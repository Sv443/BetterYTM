import { consumeStringGen, type SerializedDataStore } from "@sv443-network/userutils";
import { copyToClipboard, downloadFile } from "@util/dom.ts";
import { t } from "@util/translations.ts";
import { loggers } from "@util/logging.ts";
import { onInteraction } from "@util/input.ts";
import { createElement } from "@util/element.ts";
import { getSerializerStoresIds, getDSSerializer } from "@/serializers.ts";
import { ExImDialog, type ExImDialogOpts } from "@comp/ExImDialog.ts";
import { showToast } from "@comp/toast.ts";
import { createLongBtn } from "@comp/longButton.ts";
import packageJson from "@root/package.json" with { type: "json" };
import "./allDataExIm.css";

let allDataExImDialog: ExImDialog | undefined;

/** Creates and/or returns the AllDataExIm dialog */
export async function getAllDataExImDialog() {
  if(!allDataExImDialog) {
    const eximOpts: ExImDialogOpts = {
      id: "all-data-exim",
      width: 800,
      height: 1000,
      closeBtnEnabled: true,
      closeOnBgClick: true,
      closeOnEscPress: true,
      destroyOnClose: true,
      removeListenersOnDestroy: false,
      small: true,
      verticalAlign: "top",
      title: () => t("all_data_exim.title"),
      descExport: () => t("all_data_exim.export_desc"),
      descImport: () => t("all_data_exim.import_desc"),
      exportData: async () => await getDSSerializer(true).serialize(),
      onImport,
    };

    allDataExImDialog = new ExImDialog({
      ...eximOpts,
      renderBody: async () => await renderBody(eximOpts),
    });
  }
  return allDataExImDialog;
}

/** Called when data is imported */
async function onImport(data: string) {
  try {
    const serializer = getDSSerializer(true);
    await serializer.deserialize(data);

    showToast(t("import_success"));
  }
  catch(err) {
    loggers.dialog.error(err);
    showToast(t("import_error"));
  }
}

async function renderBody(opts: ExImDialogOpts): Promise<HTMLElement> {
  const panesCont = createElement("div");
  panesCont.classList.add("bytm-all-data-exim-dialog-panes-cont");

  //#region export

  const exportPane = createElement("div");
  exportPane.classList.add("bytm-all-data-exim-dialog-pane", "export");

  {
    const descEl = createElement("p");
    descEl.classList.add("bytm-all-data-exim-dialog-desc");
    descEl.role = "note";
    descEl.tabIndex = 0;
    descEl.textContent = descEl.ariaLabel = await consumeStringGen(opts.descExport);

    const exportPartsCont = createElement("div");
    exportPartsCont.classList.add("bytm-all-data-exim-dialog-export-parts-cont");

    const exportPartsContWrapper = createElement("div");
    exportPartsContWrapper.classList.add("bytm-all-data-exim-dialog-export-parts-cont-wrapper");

    exportPartsCont.appendChild(exportPartsContWrapper);

    const dataEl = createElement("textarea");
    dataEl.classList.add("bytm-all-data-exim-dialog-data");
    dataEl.readOnly = true;
    dataEl.tabIndex = 0;
    dataEl.value = t("click_to_reveal");

    for(const id of getSerializerStoresIds(true)) {
      const itemName = t(`all_data_exim.data_store.${id}.name`);
      const itemDesc = t(`all_data_exim.data_store.${id}.description`);

      const rowEl = createElement("div");
      rowEl.classList.add("bytm-all-data-exim-dialog-export-part-row");
      rowEl.title = itemName;

      const chkEl = createElement("input");
      chkEl.type = "checkbox";
      chkEl.classList.add("bytm-all-data-exim-dialog-export-part-toggle");
      chkEl.id = `bytm-all-data-exim-dialog-export-part-${id}`;
      chkEl.dataset.storeId = id;
      chkEl.checked = true;
      chkEl.title = itemDesc;

      chkEl.addEventListener("change", async () => {
        if(dataEl.classList.contains("revealed"))
          dataEl.value = filter(await consumeStringGen(opts.exportData));
      });

      const lblEl = createElement("label");
      lblEl.classList.add("bytm-all-data-exim-dialog-export-datastore-item-label", "bytm-ellipsis-nowrap", "bytm-abbr");
      lblEl.htmlFor = chkEl.id;
      lblEl.textContent = itemName;
      lblEl.title = itemDesc;

      rowEl.append(chkEl, lblEl);
      exportPartsContWrapper.appendChild(rowEl);
    }

    /** Filters out all data stores that are not checked */
    const filter = (data: string) => {
      const exportIds: string[] = [];

      for(const chkEl of exportPartsCont.querySelectorAll<HTMLInputElement>(".bytm-all-data-exim-dialog-export-part-toggle"))
        chkEl.checked && chkEl.dataset.storeId && exportIds.push(chkEl.dataset.storeId);

      return JSON.stringify(
        (JSON.parse(data) as SerializedDataStore[])
          .filter(({ id }) => exportIds.includes(id)),
        undefined,
        2,
      );
    };

    onInteraction(dataEl, async () => {
      dataEl.classList.add("revealed");
      dataEl.value = filter(await consumeStringGen(opts.exportData));
      dataEl.setSelectionRange(0, dataEl.value.length);
    });

    const exportCenterBtnCont = createElement("div");
    exportCenterBtnCont.classList.add("bytm-all-data-exim-dialog-center-btn-cont");

    const cpBtn = await createLongBtn({
      title: t("copy_to_clipboard"),
      text: t("copy"),
      resourceName: "icon-copy",
      ripple: true,
      async onClick({ shiftKey }) {
        const copyData = shiftKey && opts.exportDataSpecial ? opts.exportDataSpecial : opts.exportData;
        copyToClipboard(filter(await consumeStringGen(copyData)));
        await showToast({ message: t("copied_to_clipboard") });
      },
    });

    const dlBtn = await createLongBtn({
      title: t("download_file"),
      text: t("download"),
      resourceName: "icon-arrow_down",
      ripple: true,
      async onClick({ shiftKey }) {
        const dlData = filter(await consumeStringGen(shiftKey && opts.exportDataSpecial ? opts.exportDataSpecial : opts.exportData));
        copyToClipboard(dlData);

        const pad = (num: number, len = 2) => String(num).padStart(len, "0");

        const d = new Date();
        const dateStr = `${pad(d.getFullYear(), 4)}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}_${pad(d.getHours())}-${pad(d.getMinutes())}`;
        const fileName = `BetterYTM ${packageJson.version} data export ${dateStr}.json`;

        downloadFile(fileName, dlData, "application/json");
        await showToast({ message: t("downloaded_file_hint") });
      },
    });

    const btnContWrapper = createElement("div", { className: "bytm-all-data-exim-dialog-center-btn-cont-wrapper" });
    btnContWrapper.append(cpBtn, dlBtn);

    const paneContentWrapperEl = createElement("div", {
      className: "bytm-all-data-exim-dialog-pane-content-wrapper",
    });
    paneContentWrapperEl.append(descEl, dataEl, exportPartsCont);

    const hrEl = createElement("hr", { className: "bytm-hr" });

    exportCenterBtnCont.append(hrEl, btnContWrapper);
    exportPane.append(paneContentWrapperEl, exportCenterBtnCont);
  }

  //#region import

  const importPane = createElement("div");
  importPane.classList.add("bytm-all-data-exim-dialog-pane", "import");

  {
    // TODO: file upload field
    // TODO: select which stores to import

    const descEl = createElement("p");
    descEl.classList.add("bytm-all-data-exim-dialog-desc");
    descEl.role = "note";
    descEl.tabIndex = 0;
    descEl.textContent = descEl.ariaLabel = await consumeStringGen(opts.descImport);

    const dataEl = createElement("textarea");
    dataEl.classList.add("bytm-all-data-exim-dialog-data");
    dataEl.tabIndex = 0;
    dataEl.placeholder = t("paste_data_here");

    const importCenterBtnCont = createElement("div");
    importCenterBtnCont.classList.add("bytm-all-data-exim-dialog-center-btn-cont");

    const importBtn = await createLongBtn({
      title: t("start_import_tooltip"),
      text: t("import"),
      resourceName: "icon-upload",
      ripple: true,
      onClick: () => opts.onImport(dataEl.value),
    });

    const btnContWrapper = createElement("div", { className: "bytm-all-data-exim-dialog-center-btn-cont-wrapper" });
    btnContWrapper.append(importBtn);

    const paneContentWrapperEl = createElement("div", {
      className: "bytm-all-data-exim-dialog-pane-content-wrapper",
    });
    paneContentWrapperEl.append(descEl, dataEl);

    const hrEl = createElement("hr", { className: "bytm-hr" });

    importCenterBtnCont.append(hrEl, btnContWrapper);
    importPane.append(paneContentWrapperEl, importCenterBtnCont);
  }

  panesCont.append(exportPane, importPane);

  return panesCont;
}
