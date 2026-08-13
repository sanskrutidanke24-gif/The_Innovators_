/* =====================================================
   BLOOD INVENTORY JAVASCRIPT
   ===================================================== */


/* =====================================================
   SEARCH INVENTORY
   ===================================================== */

function searchInventory() {

    const bloodGroup =
        document.getElementById("bloodGroup").value
            .trim()
            .toUpperCase();

    const searchText =
        document.getElementById("search").value
            .trim()
            .toUpperCase();

    const status =
        document.getElementById("status").value
            .trim()
            .toLowerCase();


    const table =
        document.getElementById("inventoryTable");

    const rows =
        table.getElementsByTagName("tr");


    let visibleCount = 0;


    /* ================= CHECK EACH ROW ================= */

    for (let i = 0; i < rows.length; i++) {

        const row = rows[i];

        const cells = row.getElementsByTagName("td");


        if (cells.length === 0) {
            continue;
        }


        /* ================= DONOR ID ================= */

        const donorId =
            cells[1].textContent
                .trim()
                .toUpperCase();


        /* ================= BLOOD GROUP ================= */

        const rowBloodGroup =
            cells[2].textContent
                .trim()
                .toUpperCase();


        /* ================= STATUS ================= */

        const rowStatus =
            cells[6].textContent
                .trim()
                .toLowerCase();


        /* ================= BLOOD GROUP MATCH ================= */

        let bloodMatch = true;

        if (bloodGroup !== "") {

            bloodMatch =
                rowBloodGroup === bloodGroup;

        }


        /* ================= DONOR ID SEARCH MATCH ================= */

        let searchMatch = true;

        if (searchText !== "") {

            searchMatch =
                donorId.includes(searchText);

        }


        /* ================= STATUS MATCH ================= */

        let statusMatch = true;

        if (status !== "") {

            statusMatch =
                rowStatus === status;

        }


        /* ================= FINAL MATCH ================= */

        if (
            bloodMatch &&
            searchMatch &&
            statusMatch
        ) {

            row.style.display = "";

            visibleCount++;

        } else {

            row.style.display = "none";

        }

    }


    /* ================= UPDATE FOOTER ================= */

    updateTableFooter(visibleCount);

}


/* =====================================================
   CLEAR FILTERS
   ===================================================== */

function clearFilters() {

    /* Reset Blood Group */

    document.getElementById("bloodGroup").value = "";


    /* Clear Search */

    document.getElementById("search").value = "";


    /* Reset Status */

    document.getElementById("status").value = "";


    /* Show all rows */

    const table =
        document.getElementById("inventoryTable");

    const rows =
        table.getElementsByTagName("tr");


    let totalRows = 0;


    for (let i = 0; i < rows.length; i++) {

        if (
            rows[i].getElementsByTagName("td").length > 0
        ) {

            rows[i].style.display = "";

            totalRows++;

        }

    }


    /* Update footer */

    updateTableFooter(totalRows);

}


/* =====================================================
   REFRESH INVENTORY
   ===================================================== */

function refreshInventory() {

    clearFilters();

}


/* =====================================================
   UPDATE TABLE FOOTER
   ===================================================== */

function updateTableFooter(count) {

    /*
       Footer IDs are not present in index.html,
       so check before changing them.
    */

    const showingCount =
        document.getElementById("showingCount");

    const totalCount =
        document.getElementById("totalCount");


    if (showingCount) {

        if (count === 0) {

            showingCount.textContent = "0";

        } else {

            showingCount.textContent =
                "1 to " + count;

        }

    }


    if (totalCount) {

        totalCount.textContent = count;

    }

}


/* =====================================================
   SEARCH ON ENTER KEY
   ===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const searchInput =
            document.getElementById("search");


        searchInput.addEventListener(
            "keypress",
            function (event) {

                if (event.key === "Enter") {

                    searchInventory();

                }

            }
        );

    }
);