"""Deploy an explicitly named ESA version. Dry run unless --apply is given."""
import argparse
import re
import shlex
import shutil
import subprocess
from pathlib import Path

p = argparse.ArgumentParser()
p.add_argument("project")
p.add_argument("environment", choices=["staging", "production"])
p.add_argument("version", help="existing ESA version ID, not a git SHA")
p.add_argument("--apply", action="store_true")
p.add_argument("--confirm", help="project/environment/version")
a = p.parse_args()
for value in (a.project, a.version):
    if not re.fullmatch(r"[a-zA-Z0-9_][a-zA-Z0-9_.-]*", value):
        p.error("invalid name or version")
target = "/".join([a.project, a.environment, a.version])
cli = shutil.which("esa-cli") or "esa-cli"
cmd = [cli, "deploy", "--name", a.project, "--environment", a.environment,
       "--version", a.version, "--no-preview"]
print("APPLY" if a.apply else "DRY RUN", shlex.join(cmd), flush=True)
if not a.apply:
    raise SystemExit(0)
if a.confirm != target:
    p.error("confirmation must match project/environment/version")
if not any(Path(f).is_file() for f in ("esa.jsonc", "esa.toml")):
    p.error("run from the verified ESA project root")
if not shutil.which("esa-cli"):
    p.error("esa-cli unavailable on PATH")
help_result = subprocess.run([cli, "deploy", "--help"], capture_output=True, text=True)
if help_result.returncode or not all(flag in help_result.stdout for flag in cmd[2::2]):
    p.error("incompatible ESA CLI, inspect deploy --help")
raise SystemExit(subprocess.call(cmd, stdin=subprocess.DEVNULL))
