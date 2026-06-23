import {
  createContext,
  useContext,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import type { Speed, Validity } from "../data/catalog";
import { mockTxnId } from "../lib/format";

/** The 9 named flow states (filenames in the mockup bundle map 1:1 to these). */
export type Step =
  | "landing"
  | "scan"
  | "autofill"
  | "fallback-entry"
  | "select"
  | "review"
  | "otp"
  | "pay"
  | "success";

export type ScanSource = "ocr" | "tier2" | "manual";

export interface FlowState {
  step: Step;
  serial?: string;
  scanSource?: ScanSource;
  account?: string;
  /** Nickname of the active saved connection, if entered via a memory banner (commit 2). */
  nickname?: string;
  speed: Speed;
  validity?: Validity;
  txnId?: string;
}

export type FlowAction =
  | { type: "GO"; step: Step }
  | { type: "SCANNED"; serial: string; source: ScanSource }
  | { type: "SET_ACCOUNT"; account: string }
  | { type: "SET_SPEED"; speed: Speed }
  | { type: "CHOOSE_VALIDITY"; validity: Validity }
  | { type: "START_FROM_CONNECTION"; account: string; nickname?: string }
  | { type: "CONFIRM_SUCCESS" }
  | { type: "RESET" };

const initialState: FlowState = { step: "landing", speed: 50 };

function reducer(state: FlowState, action: FlowAction): FlowState {
  switch (action.type) {
    case "GO":
      return { ...state, step: action.step };
    case "SCANNED":
      return { ...state, serial: action.serial, scanSource: action.source, step: "autofill" };
    case "SET_ACCOUNT":
      return { ...state, account: action.account };
    case "SET_SPEED":
      return { ...state, speed: action.speed };
    case "CHOOSE_VALIDITY":
      return { ...state, validity: action.validity, step: "review" };
    case "START_FROM_CONNECTION":
      return {
        ...initialState,
        account: action.account,
        nickname: action.nickname,
        scanSource: "manual",
        step: "select",
      };
    case "CONFIRM_SUCCESS":
      return { ...state, txnId: state.txnId ?? mockTxnId(), step: "success" };
    case "RESET":
      return { ...initialState };
    default:
      return state;
  }
}

const FlowContext = createContext<{
  state: FlowState;
  dispatch: Dispatch<FlowAction>;
} | null>(null);

export function FlowProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <FlowContext.Provider value={{ state, dispatch }}>{children}</FlowContext.Provider>;
}

export function useFlow() {
  const ctx = useContext(FlowContext);
  if (!ctx) throw new Error("useFlow must be used within FlowProvider");
  return ctx;
}
