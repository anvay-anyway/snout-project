// --- dummy providers for services ---
// --- dummy providers for services ---
const PROVIDERS = {
  vets: [
    { 
      name: "Dr. Priya Mehta", 
      location: "Koregaon Park, Pune", 
      rating: 4.8, 
      fee: "₹500", 
      img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e" 
    },
    { 
      name: "Dr. Arjun Patel", 
      location: "Baner, Pune", 
      rating: 4.6, 
      fee: "₹450", 
      img: "https://thumbs.dreamstime.com/z/veterinarian-doctor-4355382.jpg" 
    },
    { 
      name: "Dr. Neha Sharma", 
      location: "Khadki, Pune", 
      rating: 4.7, 
      fee: "₹400", 
      img: "https://st2.depositphotos.com/1835807/5499/i/950/depositphotos_54998991-stock-photo-veterinarian-doctor-with-jack-russell.jpg" 
    }
  ],
  groomers: [
    { 
      name: "Groom & Glow", 
      location: "Pune", 
      rating: 4.7, 
      fee: "₹300", 
      img: "https://tse1.mm.bing.net/th/id/OIP.uqAr-6uCXM4A87Q3TZpqFAHaEK?pid=Api&P=0&h=180" 
    },
    { 
      name: "FurStylers", 
      location: "Baner", 
      rating: 4.6, 
      fee: "₹350", 
      img: "https://tse1.mm.bing.net/th/id/OIP.bwCjUGGN3TfxUkEYvDUJXAHaE8?pid=Api&P=0&h=180" 
    }
  ],
  trainers: [
    { 
      name: "Pack Leaders Training", 
      location: "Viman Nagar, Pune", 
      rating: 4.9, 
      fee: "₹600", 
      img: "https://www.training.com.au/wp-content/uploads/dog-trainer.jpg" 
    },
    { 
      name: "GoodDog Trainers", 
      location: "Aundh, Pune", 
      rating: 4.5, 
      fee: "₹550", 
      img: "https://i1.wp.com/www.internetvibes.net/wp-content/uploads/2019/01/Dog-Trainer.jpg?fit=1200%2C800&ssl=1" 
    }
  ]
};


// ---- helpers for pets storage ----
const PETS_KEY = "snoutPets";
function readPets(){
  try{ return JSON.parse(localStorage.getItem(PETS_KEY) || "[]") }catch(e){ return [] }
}
function writePets(p){ localStorage.setItem(PETS_KEY, JSON.stringify(p)) }

// --- render providers for selected service ---
function renderProviders(serviceKey){
  const container = document.getElementById("providers");
  container.innerHTML = "";
  const list = PROVIDERS[serviceKey] || [];
  if(list.length === 0){
    container.innerHTML = "<p>No providers found.</p>";
    return;
  }
  list.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "provider-card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" />
      <div class="provider-info">
        <h4>${p.name}</h4>
        <p>${p.location} • Rating: ${p.rating}</p>
        <div class="provider-meta">
          <small>Fee: ${p.fee}</small>
          <button class="small-btn" data-service="${serviceKey}" data-index="${i}">Book</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });

  // attach book listeners
  container.querySelectorAll("button.small-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const service = btn.dataset.service;
      const idx = +btn.dataset.index;
      const provider = PROVIDERS[service][idx];
      // dummy "booking" — in real app we'd open booking flow.
      alert(`Booked a slot with ${provider.name} (${provider.fee}). This is a demo booking.`);
    });
  });
}

// --- services button toggles ---
document.querySelectorAll(".service-btn").forEach(b => {
  b.addEventListener("click", (ev)=>{
    document.querySelectorAll(".service-btn").forEach(x=>x.classList.remove("active"));
    b.classList.add("active");
    const svc = b.dataset.service;
    renderProviders(svc);
  });
});

// --- modal / form logic ---
const openAddPet = document.getElementById("openAddPet");
const modal = document.getElementById("addPetModal");
const closeModal = document.getElementById("closeModal");
const cancelBtn = document.getElementById("cancelBtn");
const addPetForm = document.getElementById("addPetForm");
const petsListEl = document.getElementById("petsList");

function showModal(){ modal.classList.remove("hidden") }
function hideModal(){ modal.classList.add("hidden"); addPetForm.reset(); }

openAddPet.addEventListener("click", showModal);
closeModal.addEventListener("click", hideModal);
cancelBtn.addEventListener("click", hideModal);
modal.addEventListener("click", (e)=>{ if(e.target === modal) hideModal(); });

// read file as dataURL helper
function fileToDataURL(file){
  return new Promise((resolve, reject)=>{
    if(!file) return resolve(null);
    const fr = new FileReader();
    fr.onload = ()=>resolve(fr.result);
    fr.onerror = ()=>resolve(null);
    fr.readAsDataURL(file);
  });
}

// on submit, save pet
addPetForm.addEventListener("submit", async (e)=>{
  e.preventDefault();
  const form = e.target;
  const fd = new FormData(form);
  const pet = {
    name: fd.get("name")?.trim() || "Unnamed",
    type: fd.get("type"),
    breed: fd.get("breed")?.trim() || "",
    age: fd.get("age") || "",
    gender: fd.get("gender") || "",
    vaccinationStatus: fd.get("vaccinationStatus") || "Pending",
    photo: null,
    createdAt: Date.now()
  };


  const file = fd.get("photo");
  if(file && file.size && file.type.startsWith("image/")){
    pet.photo = await fileToDataURL(file);
  } else {
    // placeholder image if no upload
    pet.photo = "https://via.placeholder.com/300x200?text=Pet";
  }

  const pets = readPets();
  pets.push(pet);
  writePets(pets);
  hideModal();
  renderPets();
});

// render pets in dashboard
function renderPets(){
  const pets = readPets();
  petsListEl.innerHTML = "";
  if(pets.length === 0){
    petsListEl.innerHTML = `<p>No pets yet. Click "Add Pet" to create one.</p>`;
    return;
  }
  pets.forEach((p, idx) => {
    const card = document.createElement("div");
    card.className = "pet-card";
    card.innerHTML = `
      <img src="${p.photo}" alt="${p.name}">
      <h4>${p.name}</h4>
      <p>${p.type} ${p.breed?("• "+p.breed):""}</p>
      <p>Age: ${p.age || "—"} • ${p.gender || "—"}</p>
      <p>Vaccination Status: ${p.vaccinationStatus || "Unknown"}</p>
      <div style="margin-top:8px;display:flex;gap:8px;justify-content:center">
        <button class="small-btn" data-action="edit" data-index="${idx}">Edit</button>
        <button class="small-btn" data-action="delete" data-index="${idx}">Delete</button>
      </div>
    `;
    petsListEl.appendChild(card);
  });

  // attach delete/edit handlers
  petsListEl.querySelectorAll("button.small-btn").forEach(btn=>{
    btn.addEventListener("click", (e)=>{
      const action = btn.dataset.action;
      const i = +btn.dataset.index;
      if(action === "delete"){
        const pets = readPets();
        pets.splice(i,1);
        writePets(pets);
        renderPets();
      } else if(action === "edit"){
        openEditPet(i);
      }
    });
  });
}

// edit (quick) — loads pet into modal for editing
async function openEditPet(index){
  const pets = readPets();
  const pet = pets[index];
  if(!pet) return;
  showModal();
  // populate fields
  addPetForm.name.value = pet.name;
  addPetForm.type.value = pet.type;
  addPetForm.breed.value = pet.breed;
  addPetForm.age.value = pet.age;
  addPetForm.gender.value = pet.gender;
  addPetForm.vaccinationStatus.value = pet.vaccinationStatus || "";


  // on submit replace existing pet instead of pushing new
  const originalHandler = addPetForm.onsubmit;
  addPetForm.onsubmit = async function(ev){
    ev.preventDefault();
    const fd = new FormData(addPetForm);
    pet.name = fd.get("name")?.trim() || pet.name;
    pet.type = fd.get("type");
    pet.breed = fd.get("breed")?.trim() || pet.breed;
    pet.age = fd.get("age") || pet.age;
    pet.gender = fd.get("gender") || pet.gender;
    pet.vaccinationStatus = fd.get("vaccinationStatus") || pet.vaccinationStatus;


    const file = fd.get("photo");
    if(file && file.size && file.type.startsWith("image/")){
      pet.photo = await fileToDataURL(file);
    }
    const all = readPets();
    all[index] = pet;
    writePets(all);
    addPetForm.onsubmit = originalHandler;
    hideModal();
    renderPets();
  };
}

// --- initial UI state ---
document.addEventListener("DOMContentLoaded", ()=>{
  // make first service active and render vets
  const firstBtn = document.querySelector('.service-btn[data-service="vets"]');
  if(firstBtn) firstBtn.classList.add("active");
  renderProviders("vets");
  renderPets();
});

// marketplace
const marketplaceItems = [
  {
    name: "Dog Collar",
    price: "₹499",
    image: "https://m.media-amazon.com/images/I/81t3HbFE+RL._AC_SL1500_.jpg",
    description: "Durable and comfortable collar for your furry friend."
  },
  {
    name: "Cat Toy Set",
    price: "₹299",
    image: "https://tse1.mm.bing.net/th/id/OIP.Y7i7Q3-SJlC7s44uZeAATQHaHa?pid=Api&P=0&h=180",
    description: "Fun toy set to keep your cat entertained all day."
  },
  {
    name: "Pet Shampoo",
    price: "₹399",
    image: "https://i5.walmartimages.com/seo/Dog-Shampoo-Itchy-Skin-Oatmeal-Hydrating-Moisturizing-Soap-Dogs-Sensitive-Dry-Puppy-Lavender_aa5d64c7-74c3-4d86-908b-9a9377bb99cb.0f8bb2a1c606095ba270dacc16c62100.jpeg",
    description: "Gentle, natural shampoo for all breeds."
  },
  {
    name: "Dog Bed",
    price: "₹1,499",
    image: "https://tse2.mm.bing.net/th/id/OIP.Pske3EQrLy69ZzFU7qIqAQHaHa?pid=Api&P=0&h=180",
    description: "Soft and cozy bed for your dog to nap peacefully."
  },
  {
    name: "Pet Food Bowl",
    price: "₹349",
    image: "https://m.media-amazon.com/images/I/71axQ07Bu+L._AC_.jpg",
    description: "Stainless steel food bowl for clean and easy feeding."
  }
];


const marketplaceContainer = document.getElementById("marketplaceContainer");

marketplaceItems.forEach(item => {
  const card = document.createElement("div");
  card.classList.add("product-card");
  card.innerHTML = `
    <img src="${item.image}" alt="${item.name}">
    <h3>${item.name}</h3>
    <p>${item.description}</p>
    <strong>${item.price}</strong><br>
    <button>Add to Cart</button>
  `;
  marketplaceContainer.appendChild(card);
});



const communityPosts = [
  {
    username: "Bella 🐶",
    image: "https://wallpapers.com/images/file/dog-walking-pictures-gxe7d164nqf515o4.jpg",
    caption: "Had an amazing walk in the park today!",
    likes: 12,
    comments: ["So cute!", "Aww ❤️"]
  },
  {
    username: "Max 🐾",
    image: "https://uploads-ssl.webflow.com/5bb7a2fc07a756534392cb2b/614b3ed208e3c25d3ce31f60_Pe9S4dqKen-KtR_dG-ADw_0dK2iqgN1IqxYTkzUGeZJSyTZTeTeF0AuzF9pxrk2_HxytFnHu6hLCz9Pf798ETGXETN7uL0WwEUseTDivymf1hRma0jgVeC5FJql_C3XLHcuGwiCL=s0.jpeg",
    caption: "Bath time wasn't as bad this time 😅",
    likes: 8,
    comments: ["Haha adorable!", "Look at that face!"]
  },
  {
    username: "Luna 🐕",
    image: "https://tse1.mm.bing.net/th/id/OIP.FGr_XyFA8CAY43p68165cwHaE8?pid=Api&P=0&h=180",
    caption: "New toy, who dis?",
    likes: 15,
    comments: ["So playful!", "Where’d you get that toy?"]
  },
  {
    username: "Charlie 🦴",
    image: "https://tse4.mm.bing.net/th/id/OIP.UHj14f7FbmsLfeZSTxrVdgHaEo?pid=Api&P=0&h=180",
    caption: "Lazy Sunday vibes 💤",
    likes: 9,
    comments: ["Mood!", "That’s adorable"]
  },
  {
    username: "Rocky 🐾",
    image: "https://tse3.mm.bing.net/th/id/OIP.MC8goJn2WXgjqVeXTMoJXQHaE7?pid=Api&P=0&h=180",
    caption: "Training hard with my hooman 💪🐕",
    likes: 22,
    comments: ["Good boy!", "Such focus 😍"]
  }
];


communityPosts.forEach((post, index) => {
  const card = document.createElement("div");
  card.classList.add("post-card");
  card.innerHTML = `
    <img src="${post.image}" alt="${post.username}">
    <div class="post-content">
      <h3>${post.username}</h3>
      <p>${post.caption}</p>
      <div class="like-section">
        <button class="like-btn" id="likeBtn${index}">❤️ ${post.likes} Likes</button>
      </div>
      <div class="comment-box">
        <input type="text" placeholder="Add a comment..." id="commentInput${index}">
        <button onclick="addComment(${index})">Post</button>
      </div>
      <div class="comment-list" id="commentList${index}">
        ${post.comments.map(c => `<p>💬 ${c}</p>`).join("")}
      </div>
    </div>
  `;
  communityContainer.appendChild(card);

  // Like functionality
  document.getElementById(`likeBtn${index}`).addEventListener("click", () => {
    post.likes++;
    document.getElementById(`likeBtn${index}`).innerText = `❤️ ${post.likes} Likes`;
  });
});

// Comment functionality
function addComment(index) {
  const input = document.getElementById(`commentInput${index}`);
  const commentList = document.getElementById(`commentList${index}`);
  if (input.value.trim() !== "") {
    const newComment = document.createElement("p");
    newComment.innerHTML = `💬 ${input.value}`;
    commentList.appendChild(newComment);
    input.value = "";
  }
}







