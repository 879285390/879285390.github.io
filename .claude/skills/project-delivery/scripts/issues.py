"""Read-only GitHub issue lookup. Run from the target workspace."""
import argparse
import json
import re
import subprocess

p = argparse.ArgumentParser()
p.add_argument("repo", help="owner/repo")
p.add_argument("number", nargs="?", type=int)
p.add_argument("--comments", action="store_true")
a = p.parse_args()
if not re.fullmatch(r"[\w][\w.-]*/[\w.][\w.-]*", a.repo):
    p.error("expected owner/repo")
fields = "number,title,state,url,labels,assignees,updatedAt"
cmd = ["gh", "issue"]
if a.number is None:
    if a.comments:
        p.error("specify issue number for comments")
    query = """
    query($owner:String!, $repo:String!, $cursor:String) {
      repository(owner:$owner, name:$repo) {
        issues(first:50, after:$cursor) {
          pageInfo { hasNextPage endCursor }
          nodes {
            number title url state updatedAt assignees(first:100) { nodes { login } }
            projectItems(first:100) {
              pageInfo { hasNextPage }
              nodes {
                project { title url }
                status: fieldValueByName(name:"Status") {
                  ... on ProjectV2ItemFieldSingleSelectValue { name }
                }
              }
            }
          }
        }
      }
    }
    """
    owner, repo = a.repo.split("/")
    args = ["gh", "api", "graphql", "-f", "query=" + query,
            "-f", "owner=" + owner, "-f", "repo=" + repo]
    cursor = None
    matches = {}
    while True:
        page = args + (["-f", "cursor=" + cursor] if cursor else [])
        result = subprocess.run(page, stdout=subprocess.PIPE, check=True)
        data = json.loads(result.stdout)
        if data.get("errors") or not data["data"]["repository"]:
            raise SystemExit("Cannot read repository or project data")
        issues = data["data"]["repository"]["issues"]
        for issue in issues["nodes"]:
            items = issue["projectItems"]
            if items["pageInfo"]["hasNextPage"]:
                raise SystemExit(f"Too many projects for #{issue['number']}, results incomplete")
            selected = [item for item in items["nodes"]
                        if ((item.get("status") or {}).get("name") or "").strip().casefold()
                        in {"todo", "in progress"}]
            if selected:
                issue["projectItems"] = selected
                issue["assignees"] = issue["assignees"]["nodes"]
                matches[issue["number"]] = issue
        if not issues["pageInfo"]["hasNextPage"]:
            break
        cursor = issues["pageInfo"]["endCursor"]
    print(json.dumps(list(matches.values()), ensure_ascii=False))
    raise SystemExit(0)
else:
    if a.number < 1:
        p.error("use a positive issue number")
    cmd += ["view", str(a.number)]
    fields += ",body,milestone" + (",comments" if a.comments else "")
raise SystemExit(subprocess.call(cmd + ["-R", a.repo, "--json", fields]))
