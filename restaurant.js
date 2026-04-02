import { db } from "./firebase-config.js";
import {
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

let donations = [];

window.addDonation = addDonation;

async function addDonation() {
  const foodName = document.getElementById("foodName").value.trim();
  const foodType = document.getElementById("foodType").value;
  const quantity = document.getElementById("quantity").value;
  const expiry = document.getElementById("expiry").value;
  const donationLocation = document.getElementById("donationLocation").value.trim();
  const pickupDate = document.getElementById("pickupDate").value;
  const pickupTime = document.getElementById("pickupTime").value;

  if (
    foodName === "" ||
    quantity === "" ||
    donationLocation === "" ||
    pickupDate === "" ||
    pickupTime === ""
  ) {
    alert("Please fill in all required fields");
    return;
  }

  const donation = {
    name: foodName,
    type: foodType,
    qty: quantity,
    expiry: expiry,
    location: donationLocation,
    pickupDate: pickupDate,
    pickupTime: pickupTime
  };

  try {
    await addDoc(collection(db, "donations"), donation);

    document.getElementById("foodName").value = "";
    document.getElementById("quantity").value = "";
    document.getElementById("expiry").value = "";
    document.getElementById("donationLocation").value = "";
    document.getElementById("pickupDate").value = "";
    document.getElementById("pickupTime").value = "";

    alert("Donation saved successfully");
    loadDonations();
  } catch (error) {
    console.error("Error saving donation:", error);
    alert("Could not save donation");
  }
}

async function loadDonations() {
  try {
    const querySnapshot = await getDocs(collection(db, "donations"));
    donations = [];

    querySnapshot.forEach((doc) => {
      donations.push(doc.data());
    });

    displayDonations();
  } catch (error) {
    console.error("Error loading donations:", error);
  }
}

function displayDonations() {
  const container = document.getElementById("donationList");
  container.innerHTML = "";

  if (donations.length === 0) {
    container.innerHTML = "<p>No donations posted yet.</p>";
    return;
  }

  for (let i = 0; i < donations.length; i++) {
    const item = donations[i];

    const card = document.createElement("div");
    card.className = "listing";

    card.innerHTML =
      "<h3>" + item.name + "</h3>" +
      "<p><strong>Type:</strong> " + item.type + "</p>" +
      "<p><strong>Quantity:</strong> " + item.qty + " kg</p>" +
      "<p><strong>Best Before:</strong> " + item.expiry + "</p>" +
      "<p><strong>Location:</strong> " + item.location + "</p>" +
      "<p><strong>Pickup Date:</strong> " + item.pickupDate + "</p>" +
      "<p><strong>Pickup Time:</strong> " + item.pickupTime + "</p>";

    container.appendChild(card);
  }
}
loadDonations();