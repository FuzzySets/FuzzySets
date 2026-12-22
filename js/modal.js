// 公演画像（.performance-img）をクリックしたときの拡大表示
const modal = document.getElementById("image-modal");
const modalImg = document.getElementById("modal-img");
const closeBtn = document.querySelector(".modal-close");

document.querySelectorAll(".performance-img").forEach((img) => {
  img.addEventListener("click", () => {
    modal.style.display = "block";
    modalImg.src = img.src;
  });
});

closeBtn.onclick = () => (modal.style.display = "none");

modal.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};
