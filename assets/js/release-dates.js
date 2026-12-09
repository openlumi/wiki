const releaseDateFormatter = new Intl.DateTimeFormat(navigator.languages, {
  dateStyle: "medium",
  timeStyle: "medium",
});

for (const element of document.querySelectorAll("time[data-epoch]")) {
  const date = new Date(Number(element.dataset.epoch) * 1000);
  element.textContent = releaseDateFormatter.format(date);
}
