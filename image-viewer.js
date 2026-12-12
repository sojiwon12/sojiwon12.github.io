const viewer = document.querySelector(".image-viewer");
const viewerFrame = viewer.querySelector(".image-frame");

for (const trigger of document.querySelectorAll("[data-project-image]")) {
  trigger.addEventListener("click", () => {
    const image = trigger.querySelector("img").cloneNode();
    image.loading = "eager";
    viewerFrame.classList.toggle("image-frame--cad", trigger.classList.contains("image-frame--cad"));
    viewerFrame.replaceChildren(image);
    viewer.showModal();
  });
}
