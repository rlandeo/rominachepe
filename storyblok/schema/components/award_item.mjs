import { text, option, withPos } from "../fields.mjs";

export default {
  name: "award_item",
  display_name: "Galardón",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    icon: option(
      [
        { name: "Trofeo", value: "trophy" },
        { name: "Medalla", value: "medal" },
        { name: "Laurel", value: "laurel" },
      ],
      { display_name: "Ícono", default_value: "trophy", required: true }
    ),
    text: text({ display_name: "Texto", required: true }),
  }),
};
