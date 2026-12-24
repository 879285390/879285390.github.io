"""List CI runs or check one run, with optional commit verification."""
import argparse
import json
import re
import subprocess
import sys

p = argparse.ArgumentParser()
p.add_argument("repo")
p.add_argument("run", type=int, nargs="?")
p.add_argument("--sha", help="full expected commit SHA")
p.add_argument("--workflow")
a = p.parse_args()
if not re.fullmatch(r"[\w][\w.-]*/[\w.][\w.-]*", a.repo):
    p.error("expected owner/repo")
if a.sha and not re.fullmatch("[0-9a-f]{40}", a.sha):
    p.error("expected full lowercase SHA")
fields = "databaseId,workflowName,headBranch,headSha,event,status,conclusion,url,attempt,createdAt"
if a.run is None:
    cmd = ["gh", "run", "list", "-R", a.repo, "--json", fields, "--limit", "20"]
    if a.sha:
        cmd += ["--commit", a.sha]
    if a.workflow:
        cmd += ["--workflow", a.workflow]
    raise SystemExit(subprocess.call(cmd))
if a.run < 1 or a.workflow:
    p.error("use a positive run ID without --workflow")
result = subprocess.run(["gh", "run", "view", str(a.run), "-R", a.repo,
                         "--json", fields + ",jobs"], stdout=subprocess.PIPE)
if result.returncode:
    sys.exit("gh run view failed")
data = json.loads(result.stdout)
print(json.dumps(data, ensure_ascii=False))
if a.sha and data["headSha"] != a.sha:
    sys.exit(4)
if data["status"] != "completed":
    sys.exit(3)
sys.exit(0 if data["conclusion"] == "success" else 5)
