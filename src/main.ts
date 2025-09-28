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

      const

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

window.addEventListener("DOMContentLoaded", () => {
  let dlstatusAnalyzeResultIFrameEl: HTMLIFrameElement | null = document.querySelector("#analyze-result-iframe");
  dlstatusAnalyzeResultTableEl = dlstatusAnalyzeResultIFrameEl?.contentDocument?.body.querySelector("#analyze-result-table");

  let escinfoAnalyzeResultIFrameEl: HTMLIFrameElement | null = document.querySelector("analyze-esc-info-result-iframe");
  escinfoAnalyzeResultTableEl = escinfoAnalyzeResultIFrameEl?.contentDocument?.body.querySelector("analyze-esc-info-result-table");

  bytesInputEl = document.querySelector("#bytes-input");

  let analyze_mode: string;

  let analyzeModeRadioButtonForm: HTMLElement | null = document.getElementById("radio-buttons");
  if(analyzeModeRadioButtonForm) {
    analyzeModeRadioButtonForm.addEventListener("change", (e) => {
      const radioButton = e.target as HTMLInputElement;
      if(radioButton && radioButton.type === 'radio') {
        analyze_mode = radioButton.value;
      }
    })
  }

  document.querySelector("#greet-form2")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (analyze_mode === "dlstatus") {
      analyze_dlstatus();
    } else {
      analyze_escinfo();
    }
  });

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
