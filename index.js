const placesData = {
  Trivandrum: ["Kovalam", "Ponmudi", "Varkala"],
  Kollam: ["Jatayu Earth Center", "Ashtamudi Lake", "Thenmala"],
  Alappuzha: ["Alleppey Backwaters", "Marari Beach", "Kuttanad"],
  Ernakulam: ["Fort Kochi", "Marine Drive", "Cherai Beach"],
  Idukki: ["Munnar", "Thekkady", "Vagamon"]
};

const districtSelect = document.getElementById("district");
const placeSelect = document.getElementById("place");
const tripForm = document.getElementById("tripForm");

districtSelect.addEventListener("change", function () {
  const selectedDistrict = this.value;

  placeSelect.innerHTML = `<option value="">Select Place</option>`;

  if (selectedDistrict) {
    placesData[selectedDistrict].forEach(function (place) {
      const option = document.createElement("option");
      option.value = place;
      option.textContent = place;
      placeSelect.appendChild(option);
    });
  }
});

tripForm.addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Tour enquiry submitted successfully!");
});


const slides = document.querySelectorAll(".slide");

const heroTitle = document.getElementById("hero-title");
const heroDesc = document.getElementById("hero-desc");
const heroContent = document.querySelector(".hero-content");

const slideData = [
{
title: "Explore Munnar",
desc: "Discover the breathtaking tea plantations and misty mountains of Kerala's most famous hill station."
},
{
title: "Relax at Kovalam Beach",
desc: "Experience golden sands, crystal-clear waters, and unforgettable sunsets."
},
{
title: "Experience Athirappilly Waterfalls",
desc: "Witness Kerala's largest waterfall, surrounded by lush forests and breathtaking natural beauty. A perfect destination for nature lovers and adventure seekers."
},
{
title: "Cruise Through Alleppey",
desc: "Enjoy a peaceful houseboat journey through Kerala's world-famous backwaters."
}
];

let current = 0;

function changeSlide(){

slides[current].classList.remove("active");

current++;

if(current >= slides.length){
current = 0;
}

slides[current].classList.add("active");

heroTitle.textContent = slideData[current].title;
heroDesc.textContent = slideData[current].desc;

heroContent.classList.remove("animate");

setTimeout(() => {
heroContent.classList.add("animate");
},100);

}

setInterval(changeSlide, 4000);