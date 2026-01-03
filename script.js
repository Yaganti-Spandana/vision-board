const board = document.getElementById("vision-board");
const noteInput = document.getElementById("note-input");
const addNoteBtn = document.getElementById("add-note");
const imageInput = document.getElementById("image-input");
const addImageBtn = document.getElementById("add-image");
const colorPicker = document.getElementById("color-picker");
const shapePicker = document.getElementById("shape-picker");

/* Drag Function */
function makeDraggable(element) {
  let offsetX, offsetY;

  element.addEventListener("mousedown", (e) => {
    offsetX = e.offsetX;
    offsetY = e.offsetY;

    function move(e) {
      element.style.left =
        e.clientX - board.offsetLeft - offsetX + "px";
      element.style.top =
        e.clientY - board.offsetTop - offsetY + "px";
    }

    function stop() {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseup", stop);
    }

    document.addEventListener("mousemove", move);
    document.addEventListener("mouseup", stop);
  });
}

/* Delete on Double Click */
function enableDeleteOnDoubleClick(element) {
  element.addEventListener("dblclick", () => {
    element.remove();
  });
}

/* Add Note */
addNoteBtn.onclick = () => {
  if (!noteInput.value.trim()) return;

  const note = document.createElement("div");
  note.className = "item note";
  note.textContent = noteInput.value;
  note.style.background = colorPicker.value;
  note.style.left = "20px";
  note.style.top = "20px";

  board.appendChild(note);
  makeDraggable(note);
  enableDeleteOnDoubleClick(note);

  noteInput.value = "";
};

/* Add Image */
addImageBtn.onclick = () => {
  const file = imageInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    const imgBox = document.createElement("div");
    imgBox.className = `item ${shapePicker.value}`;
    imgBox.style.border = `4px solid ${colorPicker.value}`;
    imgBox.style.left = "20px";
    imgBox.style.top = "20px";

    const img = document.createElement("img");
    img.src = e.target.result;

    imgBox.appendChild(img);
    board.appendChild(imgBox);
    makeDraggable(imgBox);
    enableDeleteOnDoubleClick(imgBox);
  };

  reader.readAsDataURL(file);
  imageInput.value = "";
};
