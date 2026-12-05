const restaurants = [
    {
        name: "Lovely sweets",
        locality: "Central Market",
        cuisine: "Indian",
        rating: "⭐⭐⭐⭐⭐5-Star Excellent Hygiene",
        badge: "excellent",
        scores: {
            "Kitchen Cleanliness": "🍏Excellent",
            "Safe Water Usage": "✔️Pass",
            "Raw Ingredient Storage": "✔️Pass",
            "Pest-Free Certification": "✔️Certified"
        }
    },
    {
        name: "WOW! Momo's",
        locality: "Riverside",
        cuisine: "Chinese",
        rating: "⭐⭐⭐⭐4-Star Good",
        badge: "good",
        scores: {
            "Kitchen Cleanliness": "🥬Good",
            "Safe Water Usage": "✔️Pass",
            "Raw Ingredient Storage": "✔️Pass",
            "Pest-Free Certification": "✔️Certified"
        }
    },
    {
        name: "Old Town Chaat Corner",
        locality: "Old Town",
        cuisine: "Street Food",
        rating: "⭐⭐⭐3-Star Fair",
        badge: "fair",
        scores: {
            "Kitchen Cleanliness": "😇Fair",
            "Safe Water Usage": "✔️Pass",
            "Raw Ingredient Storage": "❌Needs improvement",
            "Pest-Free Certification": "✔️Certified"
        }
    },
    {
        name: "Spice Route Cafe",
        locality: "Central Market",
        cuisine: "Indian",
        rating: "⭐Under Notice for Violations",
        badge: "notice",
        scores: {
            "Kitchen Cleanliness": "👹Needs improvement",
            "Safe Water Usage": "✔️Pass",
            "Raw Ingredient Storage": "❌Needs improvement",
            "Pest-Free Certification": "❌Pending"
        }
    }
];

const list = document.getElementById("restaurantList");

function showRestaurants() {
    const search = document.getElementById("searchInput").value.toLowerCase();
    const locality = document.getElementById("localityFilter").value;
    const cuisine = document.getElementById("cuisineFilter").value;

    const filtered = restaurants.filter(place =>
        place.name.toLowerCase().includes(search) &&
        (!locality || place.locality === locality) &&
        (!cuisine || place.cuisine === cuisine)
    );

    if (filtered.length === 0) {
        list.innerHTML = "<p>No matching food businesses found.</p>";
        return;
    }

    list.innerHTML = filtered.map(place => `
        <article class="card">
          <h3>${place.name}</h3>
          <p class="details">${place.locality} · ${place.cuisine}</p>
          <span class="badge ${place.badge}">${place.rating}</span>
          <div class="scorecard">
            ${Object.entries(place.scores).map(([label, score]) => `
              <div class="score-row">
                <span>${label}</span><strong>${score}</strong>
              </div>
            `).join("")}
          </div>
        </article>
      `).join("");
}

document.getElementById("searchInput").addEventListener("input", showRestaurants);
document.getElementById("localityFilter").addEventListener("change", showRestaurants);
document.getElementById("cuisineFilter").addEventListener("change", showRestaurants);

document.getElementById("complaintForm").addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Your request has been submitted.");
    document.getElementById("message").textContent =
        "Complaint recorded for this demo. No information was sent to a server.";
    this.reset();
});

showRestaurants();