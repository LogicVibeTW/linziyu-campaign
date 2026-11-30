import { useMemo } from "react";
import { useSheetData } from "./useSheetData";
import { site } from "../data/content";

// 服務處資訊：試算表有填就用試算表，沒填就用 content.js 的預設地址與電話
export function useOffice() {
  const { data } = useSheetData(site.officeSheetUrl);

  return useMemo(() => {
    const fields = {};
    if (site.officeSheetUrl && data) {
      data.forEach((row) => {
        const key = (row.field || "").trim();
        const value = (row.value || "").trim();
        if (key && value) fields[key] = value;
      });
    }
    const address = fields.address || site.address;
    const phone = fields.phone || site.phone;
    return {
      address,
      addressHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
      phone,
      phoneHref: `tel:${phone.replace(/[^0-9+]/g, "")}`,
      hours: fields.hours || "",
      transport: fields.transport || "",
      note: fields.note || "",
    };
  }, [data]);
}
