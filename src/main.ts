import { invoke } from "@tauri-apps/api/core";

let bytesInputEl : HTMLInputElement | null;
let dlstatusAnalyzeResultTableEl : HTMLTableElement | null | undefined;
let escinfoAnalyzeResultTableEl : HTMLTableElement | null | undefined;

export type DLInfo = {
  addr: number,
  cmd: string,
  pdiwdt: string,
  port0_str: string,
  port1_str: string,
  port2_str: string,
  port3_str: string,
};

async function analyze_dlstatus() {
  if (dlstatusAnalyzeResultTableEl) {
    // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
    const dlinfos: DLInfo[] = await invoke("greet2", {
      name: bytesInputEl?.value,
    });

    dlinfos.forEach(dlinfo => {
      const newTrElement = dlstatusAnalyzeResultTableEl?.insertRow();
      const addrTdElement = newTrElement?.insertCell();
      if (addrTdElement) {
        addrTdElement.textContent = dlinfo.addr.toString(10);
      }

      const cmdTdElement = newTrElement?.insertCell();
      if (cmdTdElement) {
        cmdTdElement.textContent = dlinfo.cmd;
      }

      const pdiwdtTdElement = newTrElement?.insertCell();
      if (pdiwdtTdElement) {
        pdiwdtTdElement.textContent = dlinfo.pdiwdt;
      }

      let port0TdElement = newTrElement?.insertCell();
      setPortStateCellElement(port0TdElement, dlinfo.port0_str);
      
      let port1TdElement = newTrElement?.insertCell();
      setPortStateCellElement(port1TdElement, dlinfo.port1_str);

      let port2TdElement = newTrElement?.insertCell();
      setPortStateCellElement(port2TdElement, dlinfo.port2_str);

      let port3TdElement = newTrElement?.insertCell();
      setPortStateCellElement(port3TdElement, dlinfo.port3_str);
    })
  }
}

function setPortStateCellElement(cellElement: HTMLTableCellElement | undefined, portState: string) : void {
  if (cellElement) {
    cellElement.textContent = portState;
    if (portState === "loop closed, with link") {
      cellElement.style.backgroundColor = 'yellow';
    } else if (portState === "loop closed, no link") {
      cellElement.style.backgroundColor = 'gray';
    } else if (portState === "loop open, with link") {
      cellElement.style.backgroundColor = 'white';
    } else {
      cellElement.style.backgroundColor = 'red';
    }
  }
}

export type ESCInfo = {
  addr: number,
  cmd: string,
  esc_type: number,
  esc_rev: number,
  esc_build: number,
  station_addr: number,
  station_alias: number,
}

async function analyze_escinfo() {
  if(escinfoAnalyzeResultTableEl) {
    const escinfos: ESCInfo[] = await invoke("parse_escinfo", {
      name: bytesInputEl?.value,
    });

    escinfos.forEach(escinfo => {
      const newTrElement = escinfoAnalyzeResultTableEl?.insertRow();
      const addrTdElement = newTrElement?.insertCell();
      if (addrTdElement) {
        addrTdElement.textContent = escinfo.addr.toString(10);
      }

      const cmdTdElement = newTrElement?.insertCell();
      if (cmdTdElement) {
        cmdTdElement.textContent = escinfo.cmd;
      }

      const esctypeTdElement = newTrElement?.insertCell();
      if (esctypeTdElement) {
        esctypeTdElement.textContent = escinfo.esc_type.toString(16);
      }

      const escrevTdElement = newTrElement?.insertCell();
      if (escrevTdElement) {
        escrevTdElement.textContent = escinfo.esc_rev.toString(16);
      }

      const escbuildTdElement = newTrElement?.insertCell();
      if (escbuildTdElement) {
        escbuildTdElement.textContent = escinfo.esc_build.toString(16);
      }

      const stationaddrTdElement = newTrElement?.insertCell();
      if (stationaddrTdElement) {
        stationaddrTdElement.textContent = escinfo.station_addr.toString(10);
      }

      const stationaliasTdElement = newTrElement?.insertCell();
      if (stationaliasTdElement) {
        stationaliasTdElement.textContent = escinfo.station_alias.toString(10);
      }
    })
  }
}

window.addEventListener("DOMContentLoaded", () => {
  dlstatusAnalyzeResultTableEl = getTableElementInIFrame("#analyze-result-iframe", "#analyze-result-table");
  escinfoAnalyzeResultTableEl = getTableElementInIFrame("#analyze-esc-info-result-iframe", "#analyze-esc-info-result-table");

  bytesInputEl = document.querySelector("#bytes-input");

  document.querySelector("#analyze-dlstatus-button")?.addEventListener("click", (e) => {
    e.preventDefault();
    analyze_dlstatus();
  })

  document.querySelector("#analyze-escinfo-button")?.addEventListener("click", (e) => {
    e.preventDefault();
    analyze_escinfo();
  })

  document.querySelector("#clear-result")?.addEventListener("click", (e) => {
    //e.preventDefault();
    if (dlstatusAnalyzeResultTableEl) {
      let rows = dlstatusAnalyzeResultTableEl.rows.length;
      if (rows > 1) {
        for (let i = 1; i < rows; i++) {
          e.preventDefault();
          dlstatusAnalyzeResultTableEl.deleteRow(1);
        }
      }
    }

    if (escinfoAnalyzeResultTableEl) {
      let rows = escinfoAnalyzeResultTableEl.rows.length;
      if (rows > 1) {
        for (let i = 1; i < rows; i++) {
          e.preventDefault();
          escinfoAnalyzeResultTableEl.deleteRow(1);
        }
      }
    }
  })
});

function getTableElementInIFrame(iframeSelector: string, tableSelector: string) : HTMLTableElement | null | undefined {
  let tableInIFrameEl: HTMLTableElement | null | undefined = undefined;

  let iframeEl : HTMLIFrameElement | null = document.querySelector(iframeSelector);
  if (iframeEl) {
    let contentDocument = iframeEl.contentDocument || iframeEl.contentWindow?.document;
    if (contentDocument) {
      tableInIFrameEl = contentDocument.querySelector(tableSelector) as HTMLTableElement | null | undefined;
    } else {
      console.log("failed to get content document of: ${iframeSelector}");
      tableInIFrameEl = null;
    }
  } else {
    console.log("failed to get iframe element: ${iframeSelector}");
    tableInIFrameEl = null;
  }

  return tableInIFrameEl
}