function renderInputs() {
  const shape = document.getElementById("shape").value;
  const inputsDiv = document.getElementById("inputs");
  inputsDiv.innerHTML = "";

  const unitSelector = `<select>
      <option value="cm">cm</option>
      <option value="m">m</option>
      <option value="in">in</option>
    </select>`;

  let html = "";

  switch (shape) {
    case "square":
      html += `<label>Side length (a)</label>
               <input type="number" id="a" oninput="calculatePerimeter()" />
               ${unitSelector}`;
      break;
    case "rectangle":
      html += `<label>Side length (a)</label>
               <input type="number" id="a" oninput="calculatePerimeter()" />
               ${unitSelector}
               <label>Side length (b)</label>
               <input type="number" id="b" oninput="calculatePerimeter()" />
               ${unitSelector}`;
      break;
    case "triangle":
      html += `<label>Side A</label>
               <input type="number" id="a" oninput="calculatePerimeter()" />
               ${unitSelector}
               <label>Side B</label>
               <input type="number" id="b" oninput="calculatePerimeter()" />
               ${unitSelector}
               <label>Side C</label>
               <input type="number" id="c" oninput="calculatePerimeter()" />
               ${unitSelector}`;
      break;
    case "circle":
      html += `<label>Radius (r)</label>
               <input type="number" id="r" oninput="calculatePerimeter()" />
               ${unitSelector}`;
      break;
  }

  inputsDiv.innerHTML = html;
  calculatePerimeter();
}

function calculatePerimeter() {
  const shape = document.getElementById("shape").value;
  let a = parseFloat(document.getElementById("a")?.value || 0);
  let b = parseFloat(document.getElementById("b")?.value || 0);
  let c = parseFloat(document.getElementById("c")?.value || 0);
  let r = parseFloat(document.getElementById("r")?.value || 0);

  let perimeter = 0;

  switch (shape) {
    case "square":
      perimeter = 4 * a;
      break;
    case "rectangle":
      perimeter = 2 * (a + b);
      break;
    case "triangle":
      perimeter = a + b + c;
      break;
    case "circle":
      perimeter = 2 * Math.PI * r;
      break;
  }

  if (perimeter > 0) {
    document.getElementById("result").value = perimeter.toFixed(2);
  } else {
    document.getElementById("result").value = "";
  }
}
