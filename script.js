// Render gadgets function

function renderGadgetsByType(type)
{
    const container = document.getElementById("category-container");
    container.innerHTML = "";

    const group = document.createElement("div");
    group.classList.add("card-group");
    group.setAttribute("data-category", type);

    const filtered = gadgets.filter(g =>
        g.type.toLowerCase() === type.toLowerCase()
    );

    if (filtered.length === 0)
    {
        container.innerHTML = "<p>No results found.</p>";
        return;
    }

    filtered.forEach(gadget =>
    {
        const card = document.createElement("div");
        card.classList.add("card");
        card.setAttribute("data-name", gadget.name.toLowerCase());

        card.innerHTML = `
      <div class="fav-icon">
        <i class="fa-solid fa-bars view-specs" title="View specs"></i>
        <i class="fa-solid fa-plus" title="Compare specs"></i>
        <i class="fa-solid fa-heart" title="Add to Favorites"></i>
      </div>
      <img src="${gadget.image}" alt="${gadget.name}">
      <hr>
      <p>${gadget.name}</p>
      <h4>${gadget.price}</h4>
    `;
        setTimeout(() =>
        {
            card.querySelector('.view-specs').addEventListener('click', () =>
            {
                showGadgetSpecs(gadget);
            });
        }, 0);

        group.appendChild(card);
    });

    container.appendChild(group);
}

// To show laptops by default
window.addEventListener("DOMContentLoaded", () =>
{
    document.getElementById("category-result").textContent = "Laptops";
    renderGadgetsByType("laptops");
});

// Search and display function (Categories)

const categories = ['laptops', 'smartphones', 'consoles']; // can add more categories (matches the type)

function handleSearch()
{
    const input = document.querySelector('.search-bar input').value.trim().toLowerCase();
    const categoryResult = document.getElementById('category-result');

    if (!input) return;

    if (categories.includes(input))
    {
        // Search by category
        renderGadgetsByType(input);
        categoryResult.textContent = capitalizeFirstLetter(input);
    } else
    {
        // Search by individual gadget name
        searchGadgetsByName(input);
    }
}

function capitalizeFirstLetter(str)
{
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Run search when clicking the icon
document.getElementById('search-btn').addEventListener('click', handleSearch);

// Run search on Enter key
document.querySelector('.search-bar input').addEventListener('keydown', (e) =>
{
    if (e.key === 'Enter')
    {
        handleSearch();
    }
});

function searchGadgetsByName(query) // Search and display function (Individual gadgets)
{
    const container = document.getElementById("category-container");
    container.innerHTML = "";

    const group = document.createElement("div");
    group.classList.add("card-group");

    const filtered = gadgets.filter(g =>
        g.name.toLowerCase().includes(query.toLowerCase())
    );

    console.log("Search query:", query);
    console.log("Filtered results:", filtered);

    if (filtered.length === 0)
    {
        document.getElementById("category-result").textContent = `No results for "${query}"`;
        container.innerHTML = "<p>No matching gadgets found.</p>";
        return;
    }

    document.getElementById("category-result").textContent = `Results for "${query}"`;

    filtered.forEach(gadget =>
    {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
      <div class="fav-icon">
        <i class="fa-solid fa-bars" title="View specs"></i>
        <i class="fa-solid fa-plus" title="Compare specs"></i>
        <i class="fa-solid fa-heart" title="Add to Favorites"></i>
      </div>
      <img src="${gadget.image}" alt="${gadget.name}">
      <hr>
      <p>${gadget.name}</p>
      <h4>${gadget.price}</h4>
    `;

        group.appendChild(card);
    });

    container.appendChild(group);
}

// Show specs feature

function showGadgetSpecs(gadget)
{
    const specsContainer = document.getElementById('specs-section');
    const specsArea = document.getElementById('specs-details');
    const hideCategory = document.getElementById('category-container');

    specsContainer.style.display = 'block'; // to show specs container
    hideCategory.style.display = 'none';

    if (gadget.type == "laptops")
    {
        specsArea.innerHTML = `
        <div class="specs-flex">
            <div id="gadget-details">
            <h4>${gadget.name}</h4>
            <img src="${gadget.image}" alt="${gadget.name}">
            <p>${gadget.price}</p>  
            </div>
            <table id="specs-data">
            <tr><td><strong>CPU:</strong></td><td>${gadget.specs.CPU}</td></tr>
            <tr><td><strong>GPU:</strong></td><td>${gadget.specs.GPU}</td></tr>
            <tr><td><strong>RAM:</strong></td><td>${gadget.specs.RAM}</td></tr>
            <tr><td><strong>Storage:</strong></td><td>${gadget.specs.Storage}</td></tr>
            <tr><td><strong>Display:</strong></td><td>${gadget.specs.Display}</td></tr>
            <tr><td><strong>Battery:</strong></td><td>${gadget.specs.Battery}</td></tr>
            <tr><td><strong>Operating System:</strong></td><td>${gadget.specs.OS}</td></tr>
            </table>
        </div>
        <footer id="return">
                <p><a href="index.html">Close</a></p>
        </footer>
        `;
    }

    else if (gadget.type == "smartphones")
    {
        specsArea.innerHTML = `
        <div class="specs-flex">
            <div id="gadget-details">
            <h4>${gadget.name}</h4>
            <img src="${gadget.image}" alt="${gadget.name}">
            <p>${gadget.price}</p>  
            </div>
            <table id="specs-data">
            <tr><td><strong>CPU:</strong></td><td>${gadget.specs.CPU}</td></tr>
            <tr><td><strong>RAM:</strong></td><td>${gadget.specs.RAM}</td></tr>
            <tr><td><strong>Storage:</strong></td><td>${gadget.specs.Storage}</td></tr>
            <tr><td><strong>Display:</strong></td><td>${gadget.specs.Display}</td></tr>
            <tr><td><strong>Camera:</strong></td><td>${gadget.specs.Camera}</td></tr>
            <tr><td><strong>Battery:</strong></td><td>${gadget.specs.Battery}</td></tr>
            </table>
        </div>
        <footer id="return">
                <p><a href="index.html">Close</a></p>
        </footer>
        `;
    }

    else if (gadget.type == "consoles")
    {
        specsArea.innerHTML = `
        <div class="specs-flex">
            <div id="gadget-details">
            <h4>${gadget.name}</h4>
            <img src="${gadget.image}" alt="${gadget.name}">
            <p>${gadget.price}</p>  
            </div>
            <table id="specs-data">
            <tr><td><strong>CPU:</strong></td><td>${gadget.specs.CPU}</td></tr>
            <tr><td><strong>GPU:</strong></td><td>${gadget.specs.GPU}</td></tr>            
            <tr><td><strong>RAM:</strong></td><td>${gadget.specs.RAM}</td></tr>
            <tr><td><strong>Storage:</strong></td><td>${gadget.specs.Storage}</td></tr>
            <tr><td><strong>Display:</strong></td><td>${gadget.specs.Display}</td></tr>
            <tr><td><strong>Disk Drive:</strong></td><td>${gadget.specs.DiskDrive}</td></tr>
            <tr><td><strong>Connectivity:</strong></td><td>${gadget.specs.Connectivity}</td></tr>
            </table>
        </div>
        <footer id="return">
                <p><a href="index.html">Close</a></p>
        </footer>
        `;
    }

}

// Rendering favorite gadgets

const favorites = [];

document.addEventListener('click', function (e)
{
    if (e.target.classList.contains('fa-heart'))
    {
        const card = e.target.closest('.card');
        const gadgetName = card.querySelector('p').textContent.trim();

        // Find gadget by name
        const gadget = gadgets.find(g => g.name === gadgetName);

        // Prevent duplicates
        if (!favorites.some(f => f.name === gadget.name))
        {
            favorites.push(gadget);
            renderFavorites();
        }

        window.alert("Added to favourites!");
    }
});

function renderFavorites()
{
    const favContainer = document.getElementById('favourites-list');
    favContainer.innerHTML = '';

    if (favorites.length === 0)
    {
        favContainer.innerHTML = '<p>No favorites yet.</p>';
        return;
    }

    favorites.forEach(gadget =>
    {
        const favCard = document.createElement('div');
        favCard.classList.add('fav-card');

        favCard.innerHTML = `
      <img src="${gadget.image}" alt="${gadget.name}" style="width: 100px; height: 100px;">
      <h4>${gadget.name}</h4>
      <button class="remove-fav" data-name="${gadget.name}" title="Remove from favourites"><i class="fa-solid fa-xmark"></i></button>
    `;

        favContainer.appendChild(favCard);

    });
}

// Remove from favorites
document.addEventListener('click', function (e)
{
    if (e.target.classList.contains('remove-fav'))
    {
        const nameToRemove = e.target.getAttribute('data-name');
        const index = favorites.findIndex(g => g.name === nameToRemove);
        if (index !== -1)
        {
            favorites.splice(index, 1);
            renderFavorites();
        }
    }

});

// Rendering comparison data

const compareList = [];

document.addEventListener('click', function (e)
{
    if (e.target.classList.contains('fa-plus'))
    {
        const card = e.target.closest('.card');
        const gadgetName = card.querySelector('p').textContent.trim();
        const gadget = gadgets.find(g => g.name === gadgetName);

        // Prevent duplicates
        if (compareList.some(item => item.name === gadget.name)) return;

        // Max 2 gadgets
        if (compareList.length >= 2)
        {
            alert("You can only compare two gadgets at a time.");
            return;
        }

        compareList.push(gadget);
        renderComparison();
    }
});

function renderComparison()
{
    const container = document.getElementById('compare-list');
    container.innerHTML = '';

    if (compareList.length === 0)
    {
        container.innerHTML = '<p>No gadgets selected for comparison.</p>';
        return;
    }

    const table = document.createElement('table');
    table.classList.add('compare-table');

    // Create header row
    const headerRow = document.createElement('tr');
    headerRow.innerHTML = `
    <th>Spec</th>
    ${compareList.map(g => `<th>${g.name}</th>`).join('')}
  `;
    table.appendChild(headerRow);

    // Define the specs to compare
    const specKeys = ['CPU', 'RAM', 'Storage', 'Display', 'Battery'];

    specKeys.forEach(key =>
    {
        const row = document.createElement('tr');
        row.innerHTML = `
      <td><strong>${key}</strong></td>
      ${compareList.map(g => `<td>${g.specs[key]}</td>`).join('')}
    `;
        table.appendChild(row);
    });

    // Add remove buttons row
    const removeRow = document.createElement('tr');
    removeRow.innerHTML = `
    <td><strong></strong></td>
    ${compareList.map(g => `
      <td><i class="fa-solid fa-xmark remove-compare" data-name="${g.name}" title="Remove from compare"></i></td>
    `).join('')}
  `;
    table.appendChild(removeRow);

    container.appendChild(table);
}

// Handle removing gadgets from compare
document.addEventListener('click', function (e)
{
    if (e.target.classList.contains('remove-compare'))
    {
        const name = e.target.getAttribute('data-name');
        const index = compareList.findIndex(g => g.name === name);
        if (index !== -1)
        {
            compareList.splice(index, 1);
            renderComparison();
        }
    }
});


