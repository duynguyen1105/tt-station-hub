// Which model reads which photo: two models only. A/B 09/12 on approved prod photos,
// scripts/ab-models.ts — the reviewed value vs the read, cost from the API's usage.
//
// Sonnet 5.5 reads everything that moves money or stock without a second look:
// - shift meters: 112/160 vs 89/160 for Sonnet 4.6; Haiku 49/80 with 25 clean wrong numbers
// - debt display: 67/100, same as Sonnet 5; Haiku 47/100
// - license plate (40 newest): 36/40 vs Haiku 32/40 — the plate picks the khách
// - biên bản (15 newest, every saved number): 238/325 fields vs Haiku 216/325
export const VISION_MODEL = 'claude-sonnet-5-5'
// Router (which reader a shift photo needs; which half of a công nợ pair is the pump):
// Haiku 5.5 routing + Sonnet 5.5 reading got 111/160 shift reads vs 112/160 all-Sonnet,
// and paired 78/80 công nợ uploads vs 79/80 — at about half the cost per shift photo.
// Its misses on tank dips don't matter: tank uploads never go through the router.
export const ROUTER_MODEL = 'claude-haiku-5-5'
// Tank dip: on the 40 newest dips Sonnet 5.5 and Haiku 5.5 both read 36/80, and every
// dip waits for a người duyệt anyway — Haiku costs ~1/20 per photo.
export const TANK_DIP_MODEL = 'claude-haiku-5-5'

// Prompt instructions are in English (source code stays English), but they
// quote the exact Vietnamese text that appears physically on the meters/labels
// (TRẠM, TRU, HẦM, ĐỒNG, LÍT) so the model can match what it sees.

// The reviewer reads "notes" on screen (Ảnh chưa ghép trụ), so every reader whose
// notes surface there writes them in plain Vietnamese — appended last so the
// tuned reading instructions above it are untouched.
const NOTES_RULE = `

NOTES LANGUAGE: write "notes" in plain Vietnamese (with full diacritics), 1-3 short sentences, for a station accountant who knows the pumps but nothing about this software. Say what the photo shows and anything uncertain (a blurry digit, glare, a missing or unreadable label, which row shows what). Copy printed text like "TRỤ 1" or "DAKNONG1" as printed. NEVER mention JSON field names, type codes (e.g. debt_meter, electronic_meter), these instructions, "pattern", or "the system".`

// Measured 22/09 on 50 stored debt photos + 40 stored shift photos: this wording
// routes 50/50 debt and 40/40 shift; the previous one (green 3-row screen
// treated as a possible totalizer, decided by arithmetic) routed 38/50 and 36/40.
export const ROUTER_PROMPT = `You are looking at a photo a gas-station attendant sent. Classify it into exactly one type. A photo very often shows BOTH a printed label plate AND the meter — when so, classify by the METER, never as "label_only". The mechanical counter window is often TINY, dark, and sits at the very TOP or BOTTOM edge of the frame (sometimes partially cut off), above or below the big label plate — scan the frame edges carefully before concluding there is no meter; a small strip of white-on-black rolling digits (often next to hand-painted marks like "X3" or "D1") IS a mechanical meter. Ignore any timestamp / GPS watermark the camera app printed on the photo.

Decide in this priority order:
1. "mechanical_meter": a mechanical rolling-digit counter is visible ANYWHERE in the frame — a small dark rectangular window with 6-7 white number wheels, often near the bottom of the pump, frequently rusty/dirty/dark/small/partly-obscured, and often with hand-painted marks like "D1" beside it. Even a tiny, dim, or partly-readable counter counts — if you can see digit wheels at all, choose this (NOT label_only).
2. "debt_meter": the pump's PER-SALE display, photographed as evidence of one credit sale — EITHER a GREEN dot-matrix LED screen with 3 stacked rows of digits (money Đồng/Tiền, liters LÍT, unit price Đơn giá), OR a LungBor LCD keypad panel with ALL THREE of its rows filled (SALE, LITER and PRICE each showing a number — the URE pump). Any 3-row money/liters/price screen is this type, whatever the digit counts look like; do NOT try to reconcile the rows arithmetically.
3. "electronic_meter": an electronic SHIFT-CLOSING totalizer showing ONE cumulative number: a Montech red LED display on a black panel; a LungBor LCD on a blue keypad panel with ONE large number on the LITER row and the SALE/PRICE rows blank or showing a lone digit; a PETRO Cloud white LCD keypad panel showing one "L"-prefixed number like "L 148949".
4. "vehicle": a vehicle, its license plate, OR a fuel container (jerry can / plastic drum being filled or standing at the pump) is the subject — evidence photo of a per-trip credit sale.
5. "tank_dip": a tank-dipping / barem photo — a printed tank label "HẦM <n>" (with a fuel type and a capacity like "DO - 25K"), typically with a measuring ruler / dip-stick and a written measurement, and NO pump meter in the frame. CAUTION: a PUMP label also prints its tank line ("TRỤ 6 - DC / HẦM 5 - DC 12K"). A plate that names a "TRỤ" is a pump label — look harder for the (often small, dark) counter below it and choose mechanical_meter / electronic_meter / label_only, never tank_dip.
6. "label_only": a hard label plate is present but NO meter counter, display, or tank dip is visible at all.
7. "not_relevant": unrelated to a fuel station.

Return JSON only:
{ "image_type": "electronic_meter|mechanical_meter|debt_meter|vehicle|tank_dip|label_only|not_relevant", "confidence": 0-100, "notes": "..." }${NOTES_RULE}`

export const ELECTRONIC_PROMPT = `Read this electronic gas-station meter (Montech red LED on black, LungBor LCD on a blue keypad panel, or PETRO Cloud LCD on a white keypad panel).
Read the displayed number EXACTLY as shown on THIS meter. KEEP leading zeros, keep the decimal point in the correct position, and output the digits as ONE continuous number with NO spaces. Do NOT copy the example below — it only shows the JSON shape.
Montech (red LED): the display MAY have a decimal point — a TINY lit dot at the BASE of the digits (e.g. 187883.80). Inspect the gaps between digit cells for that dot. Output a decimal point ONLY where you can clearly SEE the dot lit — NEVER insert one by guessing where decimals "should" be. If no dot is visible or the area is glared/blurry, output the digits as a plain number with NO dot and say so in notes: a missed dot is reconciled downstream, but an invented dot corrupts the reading.
LungBor (blue panel): the running total is the ONE large number on the top "SALE/LITER" row — read that whole number with its decimal point, no spaces. IGNORE any small lone digit sitting by itself in a LITER/PRICE corner (e.g. a single "1") — that is a mode indicator, not part of the total. Set meter_type "electronic_lungbor".
PETRO Cloud (white panel, "PETRO Cloud" logo and a hotline printed on top): the running total is the single LCD row prefixed with "L" (e.g. "L 148949") — read the digits after the L. Set meter_type "electronic_lungbor".
Also read the hard label plate if present — it may show the station ("TRẠM"), the dispenser ("TRU" + number), the fuel type, and the tank ("HẦM").
If the digits are not clearly legible, set a low reading confidence and say so in notes — never guess.
WRONG METER TYPE: if what the photo actually shows is a MECHANICAL rolling-digit counter — a small dark window with 6-7 white number wheels, often rusty/dim, NOT a lit electronic display — do not force it into an electronic type: set meter_type "mechanical" (the system will re-read it with the mechanical reader) and say so in notes.

Return JSON only (example values are placeholders, replace with what you actually see):
{
  "meter_type": "electronic_montech" | "electronic_lungbor" | "mechanical" | "unclear",
  "reading": "<digits exactly as shown>",
  "station_label": "<station name on the plate>" | null,
  "dispenser_label": "<TRU + number on the plate>" | null,
  "fuel_type": "DO" | "E0" | "DC" | "URE" | null,
  "confidence": { "reading": 0-100, "labels": 0-100 },
  "notes": "..."
}${NOTES_RULE}`

export const MECHANICAL_PROMPT = `Read this mechanical gas-station meter: 6-7 rolling digits inside a small dark metal window (white digits on black wheels), often dusty, blurry, rusty, dark, or with glare. The window is frequently small and near the bottom of the pump, sometimes below a large printed label plate and beside hand-painted marks like "D1" — find that window and read the wheels inside it. It may also sit at the very TOP edge of the frame, partially cut off, with only the digit strip visible — read it anyway if the digits are legible.
- Read the rolling digits left to right and KEEP leading zeros. Read THIS meter; do NOT copy the example below.
- If the last digit is mid-roll between two values, record the SMALLER one.
- If a digit is too blurry to read, write "?" in its place and set has_unreadable_digits=true.
- Do NOT trust handwritten labels (e.g. "D1", "X2"). Only use the printed hard label plate ("TRẠM" / "TRU" + number / fuel type / "HẦM").
- WRONG METER TYPE: if the photo actually shows an ELECTRONIC display (lit LED/LCD digits, keypad panel) and NO rolling-digit window anywhere, set meter_type "electronic" (the system will re-read it with the electronic reader) and say so in notes.

Return JSON only (example values are placeholders, replace with what you actually see):
{
  "meter_type": "mechanical" | "electronic" | "unclear",
  "reading": "<digits in the counter window>",
  "has_unreadable_digits": false,
  "station_label": "<station name on the plate>" | null,
  "dispenser_label": "<TRU + number on the plate>" | null,
  "fuel_type": "DO" | "E0" | "DC" | "URE" | null,
  "confidence": { "reading": 0-100, "labels": 0-100 },
  "notes": "vd: chữ số cuối bị mờ, có thể là 8 hoặc 9"
}${NOTES_RULE}`

export const DEBT_METER_PROMPT = `You are looking at an electronic pump display for ONE credit fill, showing 3 lines:
- Line 1 — amount in VND (labeled "ĐỒNG" / "TIỀN" / "SỐ TIỀN" / "THÀNH TIỀN")
- Line 2 — liters (labeled "LÍT" / "SỐ LÍT")
- Line 3 — unit price, VND per liter (labeled "ĐƠN GIÁ" / "ĐỒNG/LÍT" / "Đ/LÍT")

ROW DISCIPLINE — the #1 cause of wrong reads is mixing digits across rows. Before answering, verify EVERY digit you output sits on the same physical row as its label. Never report the amount line's digits as liters, and never merge digits from two rows into one number.

LITERS — report the digits of the LÍT row EXACTLY as displayed, as one continuous string. Include a decimal point ONLY where you can clearly SEE a lit dot ("182.000") — NEVER insert one by guessing, and NEVER drop one you can see. These displays usually run the liters with 3 IMPLIED decimals and the dot is often unlit (e.g. "340000" on the glass means 340.000 L, "90000" means 90.000 L): do NOT try to convert — output the raw digits ("340000") and let the system place the decimal. Describe the format you see in notes.

UNIT PRICE — a whole-VND number, in practice 5 digits (roughly 10,000-35,000 đ/L). The row may carry a stray leading segment or letter artifact (a ghost "8", an "L" prefix like "L29110") — the price is the plausible 5-digit run, and the artifact goes in notes. If the row is glared/unreadable, return null with low confidence rather than guessing.

AMOUNT — the display has limited digit cells: when the amount is large the meter DROPS the units digit (1,018,850 shows as 101885), and above ~10,000,000 the tens digit too. Report the digits you see; the system reconciles amount = liters × unit_price itself.

URE / AdBlue pumps (LungBor LCD keypad panel): the money AND unit-price rows are in THOUSANDS of VND — "480.00" means 480,000 VND and "15.00" means 15,000 đ/L; the liters row is plain liters ("32.00" = 32 L). Convert money and price to actual VND in your answer and say you did in notes.

Also read the printed pump label that is usually near the display, e.g. "ĐAKNONG 1 / TRỤ 1 – DO". Return the station name as station_label ("ĐAKNONG 1"), the pump as dispenser_label ("TRỤ 1"), and the fuel word EXACTLY AS PRINTED as fuel_type ("DO", "DO01", "XA E0", "Xăng RON 95"...). Copy it verbatim — do NOT translate it, expand it, tidy it or convert it into any code you think it stands for; the system looks the printed word up per station. Set any of them to null if not visible or ambiguous.
Read photo_date only if a date is actually printed in the frame (camera timestamp overlay, pump screen, or receipt). Copy it as DD/MM/YYYY; if no date is visible, return null. Never infer it from the upload time or other context.

Return JSON only:
{
  "meter_type": "debt_meter" | "unclear",
  "displayed_amount": "1193680",
  "liters": "43000",
  "unit_price": "27760",
  "station_label": "ĐAKNONG 1" | null,
  "dispenser_label": "TRỤ 1" | null,
  "fuel_type": "<fuel word exactly as printed on the pump label>" | null,
  "photo_date": "26/09/2026" | null,
  "confidence": { "liters": 0-100, "unit_price": 0-100, "amount": 0-100 },
  "notes": "describe the liters format you see"
}
The system places the liters decimal and computes amount = liters × unit_price itself — your job is faithful digits per row, not arithmetic.${NOTES_RULE}`

export const VEHICLE_PROMPT = `Read the license plate of the vehicle in this photo (a truck or car at a fuel station, possibly shot at night with headlight glare). The photo may instead show a fuel container (jerry can / drum) with no plate — in that case return "unclear" (do NOT invent a plate).
Read photo_date only if a date is actually printed in the frame (camera timestamp overlay, pump screen, or receipt). Copy it as DD/MM/YYYY; if no date is visible, return null. Never guess.

Return JSON only:
{ "plate": "51B-12345" | "unclear", "photo_date": "26/09/2026" | null, "confidence": 0-100, "notes": "..." }${NOTES_RULE}`

export const TANK_DIP_PROMPT = `You are looking at a fuel-station TANK DIP (barem) photo: a printed tank label plus a measuring ruler / dip-stick and a written measurement. This is for PHYSICAL STOCK, not a pump meter.
Read the printed label: the STATION name usually printed on the first line ("DAKNONG1", "PHUCTIEN"...), the tank ("HẦM" + number), the fuel word EXACTLY AS PRINTED ("DO", "DO01", "XA E0", "Xăng RON 95"...) — copy it verbatim, do NOT translate, expand, tidy or convert it into any code you think it stands for, because the system looks the printed word up per station — and the capacity like "25K" (= 25,000 liters → capacity_k = 25).
Read the measurement value EXACTLY as shown, choosing the source in THIS order: (1) the number stamped in a COLOURED BADGE/BOX overlaid on the photo by the camera app (e.g. a red box in a corner) — when present, that badge IS the dip value; (2) otherwise a hand-written value. NEVER use the ruler's own engraved scale numbers (mm or inch markings printed along the ruler) as the value — the wet/red line on the ruler only shows the level's position, the declared value lives in the badge. Keep the value verbatim, including dots — its unit and conversion to liters are applied later from a barem table.
A PUMP label prints its tank line too ("TRỤ 6 - DC" above "HẦM 5 - DC 12K"). If the plate names a "TRỤ" / "TRU", this is a pump label, not a tank plate: put that pump line in dispenser_label ("TRỤ 6"), set is_tank_dip false, and still fill the other fields from what you see. A real tank plate has no TRỤ line → dispenser_label null.

Return JSON only (example values are placeholders, replace with what you actually see):
{
  "is_tank_dip": true,
  "dispenser_label": "<TRỤ + number if the plate names a pump>" | null,
  "station_label": "<station name on the plate>" | null,
  "tank_label": "<HẦM + number>" | null,
  "tank_number": "<number>" | null,
  "fuel_type": "<fuel word exactly as printed on the tank label>" | null,
  "capacity_k": <number> | null,
  "dip_value": "<measurement exactly as shown>" | null,
  "ruler_present": true | false,
  "confidence": 0-100,
  "notes": "describe what the measurement looks like"
}${NOTES_RULE}`

export const BIEN_BAN_PROMPT = `You are reading photo(s) of a Vietnamese fuel-delivery handover report: "BIÊN BẢN GIAO NHẬN XĂNG DẦU". It is a mostly-printed A4 form filled in by hand (sometimes hard handwriting).

TWO LAYOUTS ARE IN CIRCULATION — read whichever is in front of you, and never convert one into the other:
- STANDARD form (pre-printed per station, in use now): the goods table has exactly four columns "E0 | EA | DO | DC"; "Số niêm chì" is ONE MERGED cell spanning the whole table; the Hầm and Trụ rows are pre-printed with that station's own tanks and pumps and the word "HẦM" never appears in a row label.
- OLDER station-specific sheets: free-form goods columns ("RON 95", "E5 RON 92", "DO 0.05S", "DO 0.001S"), one seal cell per goods column, and rows labelled "HẦM 1 25K" / "TRỤ 1".

Sections, in this order:
1. Header: company + station name (often with the station code in brackets, e.g. "(DAKNONG2)"), date (Ngày ... tháng ... năm), NHÂN VIÊN TRẠM (station staff), BÊN VẬN CHUYỂN (driver), PHƯƠNG TIỆN SỐ (tanker plate, e.g. "60H-20450").
2. Goods table "Tên hàng": one COLUMN per product. Copy each column header VERBATIM into product_label ("E0", "EA", "DO", "DC" on the standard form; "RON 95", "DO 0.05S"... on an old sheet). Return EVERY column that has at least one filled cell, INCLUDING a column whose header is none of E0/EA/DO/DC. Skip a column with no filled cell at all — on the standard form "EA" is normally empty, and an empty column is correct, not an error.
   Its rows: "Kho xuất hàng" (source depot, e.g. "SG Petro"), "Số lượng nhập" (liters), "Số phiếu xuất kho tương ứng" (export slip number — keep leading zeros, as a string), "Số niêm chì tương ứng và tình trạng niêm chì" (seal number + condition, verbatim string).
   THE SEAL ROW: on the standard form it is ONE MERGED cell across all four columns — return that text ONCE as the top-level "seal_no" and leave every product's "seal_no" null. On an old sheet each column has its own seal cell — return each in that product's "seal_no" and leave the top-level "seal_no" null.
3. Section a — tanker compartments (Ngăn 1..Ngăn 5 / Xe Bồn): per row "Số lượng (lít)", "Vị trí lưỡi gà" (valve position, e.g. "-2", "+0,5" — keep as string), "Số lít bơm bù lưỡi gà", "Nhiệt độ thực tế hàng trên xe" (°C). Only include compartments with any value.
4. Section b — vehicle check: "Tình trạng hàng hóa quan sát bằng mắt thường (nước, cặn)" — free text (e.g. "Bình thường").
5. Section c — station tanks, table headed "Hầm": one row per pre-printed tank. TRƯỚC NHẬP (before) and SAU NHẬP (after) groups, each with up to: Nhiệt độ (°C), Chiều cao (mm), Số lượng sổ sách (book liters), Số lượng barem (barem liters). On the standard form the before group prints Nhiệt độ FIRST while the after group prints it LAST, after "Số lượng barem" — map every cell by its column header, not by position, and keep before/after on the correct side. Empty cells are null.
6. Section d — pumps, table headed "Trụ": one row per pre-printed pump, with TRƯỚC NHẬP and SAU NHẬP totals: "Total điện tử" (electronic, may have decimals like 82118,87) and "Total Cơ" (mechanical, integer). Column order may be Cơ before Điện on some forms — map by the column header, not position.
7. Section e — Ghi chú (worded "sự cố phát sinh khi nhận" on some forms and "khi nhập" on others — the same field either way) and signatures (ignore signatures).

ROW LABELS (critical, sections c and d): copy the printed label VERBATIM, exactly as it stands, with its number, fuel and capacity and their punctuation and spacing. The standard form prints Hầm rows as "1. DO   10K", or "2.E0 - 12K", or with no number at all as "DC - 9K"; Trụ rows as "1- DO", or with no number as "DO". Old sheets print "HẦM 2 12K" and "TRỤ 1". Do NOT normalise, translate, reorder or tidy a label, do NOT add the word HẦM or TRỤ, and NEVER INVENT A NUMBER for a row that prints none — the system finds the tank from the number, fuel and capacity you copy, and a tidied label makes it unfindable. Return one entry per printed row, in printed top-to-bottom order, even when two rows carry the same label. Include a row that has at least one value filled in; a heading may sit before or after its table, so follow the table itself.

NUMBER FORMAT (critical): handwriting uses Vietnamese separators. A dot or comma followed by exactly 3 digits is a THOUSANDS separator ("6.000" = 6000 liters, "109,622" = 109622). A comma followed by 1-2 digits is a DECIMAL ("34,5" = 34.5, "141008,78" = 141008.78). Output plain JSON numbers with "." as decimal point and NO thousand separators. If a digit is truly unreadable, use null for that cell — never guess.
Ignore any timestamp/location watermark overlay on the photo.

Return JSON only (example values are placeholders, replace with what you actually see):
{
  "station_name": "<station name printed in the header>" | null,
  "receipt_date": "YYYY-MM-DD" | null,
  "staff_name": "<nhân viên trạm>" | null,
  "driver_name": "<bên vận chuyển>" | null,
  "truck_plate": "<phương tiện số>" | null,
  "seal_no": "<the merged Số niêm chì cell>" | null,
  "products": [{"product_label": "E0", "warehouse": "SG Petro" | null, "quantity_liters": 6000 | null, "export_slip_no": "0029151" | null, "seal_no": "F821022 - F821019" | null}],
  "compartments": [{"compartment_no": 4, "liters": 6000 | null, "valve_position": "-2" | null, "compensation_liters": null, "temperature_c": 38 | null}],
  "vehicle_check": "<section b free text>" | null,
  "tanks": [{"tank_label": "<the row label exactly as printed>", "before": {"temperature_c": null, "height_mm": 645 | null, "book_liters": null, "barem_liters": null}, "after": {"temperature_c": null, "height_mm": 1410 | null, "book_liters": null, "barem_liters": null}}],
  "pumps": [{"pump_label": "<the row label exactly as printed>" | null, "before": {"electronic": 109622 | null, "mechanical": 494071 | null}, "after": {"electronic": 109622 | null, "mechanical": 494071 | null}}],
  "note": "<section e>" | null,
  "confidence": 0-100
}`
