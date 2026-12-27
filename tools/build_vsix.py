"""
Builds the extension's VSIX (a zip with an OPC manifest that `code --install-extension`
accepts), with the standard library only: dist/<name>-<version>.vsix.

    python tools/build_vsix.py [destination]
"""
import json
import sys
import zipfile
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent.parent
CONTENT_TYPES = {".json": "application/json", ".js": "application/javascript", ".md": "text/markdown", ".txt": "text/plain"}


def extension_files():
    """The files shipped, keyed by their path in the extension: manifest, themes, README."""
    files = {"package.json": (ROOT / "package.json").read_bytes(), "README.md": (ROOT / "README.md").read_bytes()}
    for path in sorted((ROOT / "themes").rglob("*.js")):  # the pixel room, and its vector version in themes/vector/
        files[path.relative_to(ROOT).as_posix()] = path.read_bytes()
    return files


def build(destination=None):
    package = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))
    files = extension_files()
    declared = {theme[key] for theme in package["egmOffice"]["themes"] for key in ("file", "vector") if key in theme}
    missing = declared - set(files)
    if missing:
        raise SystemExit(f"Declared theme files not found: {', '.join(sorted(missing))}")
    destination = Path(destination) if destination else ROOT / "dist" / f"{package['name']}-{package['version']}.vsix"
    destination.parent.mkdir(parents=True, exist_ok=True)
    manifest = f"""<?xml version="1.0" encoding="utf-8"?>
<PackageManifest Version="2.0.0" xmlns="http://schemas.microsoft.com/developer/vsx-schema/2011" xmlns:d="http://schemas.microsoft.com/developer/vsx-schema-design/2011">
  <Metadata>
    <Identity Language="en-US" Id="{escape(package['name'])}" Version="{escape(package['version'])}" Publisher="{escape(package['publisher'])}" />
    <DisplayName>{escape(package['displayName'])}</DisplayName>
    <Description xml:space="preserve">{escape(package['description'])}</Description>
    <Categories>Other</Categories>
    <Properties>
      <Property Id="Microsoft.VisualStudio.Code.Engine" Value="{escape(package['engines']['vscode'])}" />
      <Property Id="Microsoft.VisualStudio.Code.ExtensionDependencies" Value="" />
      <Property Id="Microsoft.VisualStudio.Code.ExtensionPack" Value="" />
      <Property Id="Microsoft.VisualStudio.Code.ExtensionKind" Value="workspace" />
      <Property Id="Microsoft.VisualStudio.Services.Links.Source" Value="{escape(package['repository']['url'])}" />
    </Properties>
  </Metadata>
  <Installation>
    <InstallationTarget Id="Microsoft.VisualStudio.Code" />
  </Installation>
  <Dependencies />
  <Assets>
    <Asset Type="Microsoft.VisualStudio.Code.Manifest" Path="extension/package.json" Addressable="true" />
    <Asset Type="Microsoft.VisualStudio.Services.Content.Details" Path="extension/README.md" Addressable="true" />
  </Assets>
</PackageManifest>
"""
    defaults = "".join(f'<Default Extension="{ext}" ContentType="{kind}"/>' for ext, kind in sorted(CONTENT_TYPES.items()))
    content_types = (
        '<?xml version="1.0" encoding="utf-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
        f'<Default Extension=".vsixmanifest" ContentType="text/xml"/>{defaults}</Types>'
    )
    with zipfile.ZipFile(destination, "w", zipfile.ZIP_DEFLATED) as vsix:
        vsix.writestr("[Content_Types].xml", content_types)
        vsix.writestr("extension.vsixmanifest", manifest)
        for name, data in files.items():
            vsix.writestr(f"extension/{name}", data)
    return destination


if __name__ == "__main__":
    print(build(sys.argv[1] if len(sys.argv) > 1 else None))
