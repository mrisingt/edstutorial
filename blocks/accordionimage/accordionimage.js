export default function decorate(block) { 

  /*[...block.children].forEach((row) => {
    console.log("this is a row: ", row);
  });*/

  const accordionImage = document.querySelector(".accordionimage");
  console.log("Element is: ", accordionImage.children[0]);
  // First Row Elements
  const accordionFrFc = accordionImage.children[0];
  console.log("First row elements: ", accordionFrFc);
  const accordionFrSc = accordionFrFc.children[1];
  console.log("First row, second column is: ", accordionFrSc);

  // Second Row Elements
  const accordionSrFc = accordionImage.children[1];
  console.log("Second row elements: ", accordionSrFc);
  const accordionSrSc = accordionSrFc.children[1];
  console.log("Second row, second column is: ", accordionSrSc);

  accordionFrSc.addEventListener("click", () => {

    if (accordionSrSc.style.display === "flex") {
      accordionSrSc.style.display = "none";
    } else {
      accordionSrSc.style.display = "flex";
    }

  });
}
