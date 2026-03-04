import { Notice, Plugin } from "obsidian";

function clean(v?: string): string {
  return (v ?? "").trim();
}

export default class SioyekBridgePlugin extends Plugin {
  onload() {
    this.registerObsidianProtocolHandler("sioyek", async (params) => {
      const file = clean(params.file);
      const pageRaw = clean(params.page);

      if (!file) {
        new Notice("Sioyek Bridge: missing file");
        return;
      }

      const pageNum = Number(pageRaw);
      const page = Number.isFinite(pageNum) && pageNum > 0 ? Math.floor(pageNum) : null;

      const linkText = page ? `${file}#page=${page}` : file;

      await this.app.workspace.openLinkText(linkText, "", false);
    });
  }
}
