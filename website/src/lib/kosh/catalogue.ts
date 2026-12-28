import {
  kindLabels,
  libraryItems,
  libraryKinds,
  librarySortOptions,
  parseLibrarySort,
  sortLibraryItems,
} from "@/lib/library/libraryData";
import { resourceDetails } from "@/lib/library/resourceDetails";

export const groups = [
  {
    name: "category",
    label: "Category",
    options: Array.from(
      new Set(libraryItems.map((i) => i.category)),
      (value) => ({ value, label: value }),
    ),
  },
  {
    name: "format",
    label: "Format",
    options: libraryKinds.map((value) => ({ value, label: kindLabels[value] })),
  },
  { name: "sort", label: "Sort by", options: librarySortOptions },
];
export function matches(params: Pick<URLSearchParams, "get">) {
  const terms = (params.get("q") || "")
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  const category = params.get("category"),
    kind = params.get("format");
  return sortLibraryItems(
    libraryItems.filter((item) => {
      const text = [
        item.title,
        item.category,
        kindLabels[item.kind],
        item.kind,
        item.summary,
        item.useWhen,
        ...item.includes,
        resourceDetails[item.id].outcome,
      ]
        .join(" ")
        .toLowerCase();
      return (
        (!kind || kind === item.kind) &&
        (!category || category === item.category) &&
        terms.every((t) => text.includes(t))
      );
    }),
    parseLibrarySort(params.get("sort")),
  );
}
export function updateCatalogue(name: string, value: string) {
  const url = new URL(location.href);
  if (value) url.searchParams.set(name, value);
  else url.searchParams.delete(name);
  history.replaceState(null, "", url);
}
