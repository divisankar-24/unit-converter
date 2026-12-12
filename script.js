// Each factor is the size of one unit expressed in the base unit of its group.
const units = {
  Length:   { m: 1, mm: 0.001, cm: 0.01, km: 1000, inch: 0.0254, ft: 0.3048 },
  Mass:     { kg: 1, g: 0.001, tonne: 1000, lb: 0.45359237 },
  Force:    { N: 1, kN: 1000, kgf: 9.80665, lbf: 4.4482216152605 },
  Pressure: { Pa: 1, kPa: 1000, MPa: 1e6, bar: 1e5, atm: 101325, psi: 6894.757293168 },
  Torque:   { "N·m": 1, "kgf·m": 9.80665, "lbf·ft": 1.3558179483314 },
  Energy:   { J: 1, kJ: 1000, cal: 4.184, kWh: 3.6e6, BTU: 1055.05585262 },
  Power:    { W: 1, kW: 1000, "hp (mechanical)": 745.69987158227, "PS (metric hp)": 735.49875 },
  Temperature: { "°C": null, "°F": null, K: null }
};

const $ = id => document.getElementById(id);
const fill = (select, list) => select.replaceChildren(...list.map(name => new Option(name)));

function convertTemperature(v, from, to) {
  const c = from === "°F" ? (v - 32) * 5 / 9 : from === "K" ? v - 273.15 : v;
  return to === "°F" ? c * 9 / 5 + 32 : to === "K" ? c + 273.15 : c;
}

function convert() {
  const group = $("category").value;
  const from = $("from").value, to = $("to").value;
  const v = $("input").valueAsNumber;
  if (Number.isNaN(v)) { $("result").textContent = "Enter a value"; return; }
  const out = group === "Temperature"
    ? convertTemperature(v, from, to)
    : v * units[group][from] / units[group][to];
  $("result").textContent = Number(out.toPrecision(8));
}

function loadUnits() {
  const names = Object.keys(units[$("category").value]);
  fill($("from"), names);
  fill($("to"), names);
  $("to").selectedIndex = 1;
  convert();
}

fill($("category"), Object.keys(units));
$("category").addEventListener("change", loadUnits);
["input", "from", "to"].forEach(id => $(id).addEventListener("input", convert));
$("swap").addEventListener("click", () => {
  [$("from").value, $("to").value] = [$("to").value, $("from").value];
  convert();
});
loadUnits();
