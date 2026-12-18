const format = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeZone: "UTC",
});
export function articleDate(date: string) {
  return format.format(new Date(date));
}
