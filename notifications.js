/*
    USER NOTIFICATION FRONTEND
*/


const API_BASE = "/api/user";


// --------------------------------------------------
// USER EMAIL
// --------------------------------------------------

// For testing you can temporarily set the logged-in user's email here.
//
// Later we can connect this to your actual Django login system.

const USER_EMAIL =
    localStorage.getItem("userEmail") ||
    prompt("Enter your registered Gmail address:");

if (USER_EMAIL) {
    localStorage.setItem("userEmail", USER_EMAIL);
}


// --------------------------------------------------
// ELEMENTS
// --------------------------------------------------

const notificationContainer =
    document.getElementById(
        "notificationContainer"
    );

const requestCount =
    document.getElementById(
        "requestCount"
    );

const searchInput =
    document.getElementById(
        "searchInput"
    );

const searchBtn =
    document.getElementById(
        "searchBtn"
    );

const clearBtn =
    document.getElementById(
        "clearBtn"
    );

const donorModal =
    document.getElementById(
        "donorModal"
    );

const closeModal =
    document.getElementById(
        "closeModal"
    );

const donorName =
    document.getElementById(
        "donorName"
    );

const donorEmail =
    document.getElementById(
        "donorEmail"
    );

const submitDonation =
    document.getElementById(
        "submitDonation"
    );

const modalMessage =
    document.getElementById(
        "modalMessage"
    );


let selectedRequestId = null;


// --------------------------------------------------
// LOAD NOTIFICATIONS
// --------------------------------------------------

async function loadNotifications(search = "") {

    if (!USER_EMAIL) {

        notificationContainer.innerHTML = `
            <div class="empty">
                Please login to view notifications.
            </div>
        `;

        return;
    }


    notificationContainer.innerHTML = `
        <div class="loading">
            Loading notifications...
        </div>
    `;


    try {

        let url =
            `${API_BASE}/notifications/?email=${encodeURIComponent(USER_EMAIL)}`;


        if (search) {

            url +=
                `&search=${encodeURIComponent(search)}`;

        }


        const response =
            await fetch(url);


        const data =
            await response.json();


        if (!data.success) {

            throw new Error(
                data.message ||
                "Unable to load notifications"
            );

        }


        requestCount.textContent =
            `${data.count} Request${data.count === 1 ? "" : "s"}`;


        renderNotifications(
            data.notifications
        );


    } catch (error) {

        console.error(error);

        notificationContainer.innerHTML = `
            <div class="empty">
                Unable to load notifications.
                <br>
                Please make sure Django server is running.
            </div>
        `;

    }

}


// --------------------------------------------------
// RENDER
// --------------------------------------------------

function renderNotifications(
    notifications
) {

    if (
        !notifications ||
        notifications.length === 0
    ) {

        notificationContainer.innerHTML = `
            <div class="empty">
                No notifications found.
            </div>
        `;

        return;

    }


    notificationContainer.innerHTML =
        notifications
            .map(
                notification =>
                    createNotificationCard(
                        notification
                    )
            )
            .join("");


    document
        .querySelectorAll(".view-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const id =
                        button.dataset.id;

                    viewNotification(id);

                }
            );

        });


    document
        .querySelectorAll(".help-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const id =
                        button.dataset.request;

                    openDonationModal(id);

                }
            );

        });

}


// --------------------------------------------------
// CARD
// --------------------------------------------------

function createNotificationCard(
    notification
) {

    const request =
        notification.blood_request;


    if (!request) {

        return `
            <article class="notification-card">

                <div class="notification-top">

                    <div class="blood-icon">
                        🔔
                    </div>

                    <div class="notification-content">

                        <div class="small-label">
                            Notification
                        </div>

                        <h3>
                            ${escapeHTML(
                                notification.title
                            )}
                        </h3>

                        <p>
                            ${escapeHTML(
                                notification.message
                            ).replace(
                                /\n/g,
                                "<br>"
                            )}
                        </p>

                    </div>

                </div>

            </article>
        `;

    }


    const urgent =
        request.urgent
            ? `<span class="urgent">Urgent</span>`
            : "";


    return `
        <article class="notification-card">

            ${urgent}

            <div class="notification-top">

                <div class="blood-icon">
                    💧
                </div>

                <div class="notification-content">

                    <div class="small-label">
                        Blood Group
                        ${escapeHTML(
                            request.blood_group
                        )}
                    </div>

                    <h3>
                        ${escapeHTML(
                            request.blood_group
                        )}
                        blood is urgently required
                    </h3>

                </div>

            </div>


            <div class="details">

                <div class="detail">

                    <strong>
                        👤 Patient Name
                    </strong>

                    <span>
                        ${escapeHTML(
                            request.patient_name
                        )}
                    </span>

                </div>


                <div class="detail">

                    <strong>
                        🏥 Hospital / Location
                    </strong>

                    <span>
                        ${escapeHTML(
                            request.hospital_name
                        )},
                        ${escapeHTML(
                            request.location
                        )}
                    </span>

                </div>


                <div class="detail">

                    <strong>
                        🩸 Units Required
                    </strong>

                    <span>
                        ${request.units_required}
                    </span>

                </div>

            </div>


            <div class="date">

                📅 ${escapeHTML(
                    request.request_date
                )}

            </div>


            <div class="card-actions">

                <button
                    class="view-btn"
                    data-id="${notification.id}"
                >
                    View Request
                </button>


                <button
                    class="help-btn"
                    data-request="${request.id}"
                >
                    ❤️ I Can Help
                </button>

            </div>

        </article>
    `;
}


// --------------------------------------------------
// VIEW NOTIFICATION
// --------------------------------------------------

async function viewNotification(
    notificationId
) {

    try {

        const response =
            await fetch(
                `${API_BASE}/notifications/${notificationId}/`
            );


        const data =
            await response.json();


        if (!data.success) {

            alert(
                data.message ||
                "Unable to open notification"
            );

            return;

        }


        const request =
            data.notification.blood_request;


        if (!request) {

            alert(
                data.notification.message
            );

            return;

        }


        alert(
            `Blood Request Details\n\n` +

            `Blood Group: ${request.blood_group}\n` +

            `Patient: ${request.patient_name}\n` +

            `Hospital: ${request.hospital_name}\n` +

            `Location: ${request.location}\n` +

            `Units Required: ${request.units_required}\n` +

            `Date: ${request.request_date}\n` +

            `Status: ${request.status}`
        );


        loadNotifications(
            searchInput.value.trim()
        );


    } catch (error) {

        console.error(error);

        alert(
            "Unable to connect to backend."
        );

    }

}


// --------------------------------------------------
// DONATION MODAL
// --------------------------------------------------

function openDonationModal(
    requestId
) {

    selectedRequestId =
        requestId;


    donorName.value = "";

    donorEmail.value =
        USER_EMAIL || "";

    modalMessage.textContent =
        "";


    donorModal.classList.remove(
        "hidden"
    );

}


closeModal.addEventListener(
    "click",
    () => {

        donorModal.classList.add(
            "hidden"
        );

    }
);


donorModal.addEventListener(
    "click",
    event => {

        if (
            event.target ===
            donorModal
        ) {

            donorModal.classList.add(
                "hidden"
            );

        }

    }
);


// --------------------------------------------------
// SEND DONATION RESPONSE
// --------------------------------------------------

submitDonation.addEventListener(
    "click",
    async () => {

        const name =
            donorName.value.trim();

        const email =
            donorEmail.value.trim();


        if (!name) {

            modalMessage.textContent =
                "Please enter your name.";

            return;

        }


        if (!email) {

            modalMessage.textContent =
                "Please enter your Gmail address.";

            return;

        }


        submitDonation.disabled =
            true;

        submitDonation.textContent =
            "Sending...";


        try {

            const response =
                await fetch(
                    `${API_BASE}/donor-response/`,
                    {

                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({

                            request_id:
                                selectedRequestId,

                            donor_name:
                                name,

                            donor_email:
                                email

                        })

                    }
                );


            const data =
                await response.json();


            if (!data.success) {

                throw new Error(
                    data.message ||
                    "Response failed"
                );

            }


            modalMessage.textContent =
                "Your response has been sent successfully!";


            setTimeout(
                () => {

                    donorModal.classList.add(
                        "hidden"
                    );

                },
                1500
            );


        } catch (error) {

            console.error(error);

            modalMessage.textContent =
                error.message ||
                "Unable to send response.";

        }


        submitDonation.disabled =
            false;

        submitDonation.textContent =
            "Send Response";

    }
);


// --------------------------------------------------
// SEARCH
// --------------------------------------------------

searchBtn.addEventListener(
    "click",
    () => {

        const search =
            searchInput.value.trim();

        loadNotifications(
            search
        );

    }
);


searchInput.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Enter"
        ) {

            searchBtn.click();

        }

    }
);


// --------------------------------------------------
// CLEAR
// --------------------------------------------------

clearBtn.addEventListener(
    "click",
    () => {

        searchInput.value = "";

        loadNotifications();

    }
);


// --------------------------------------------------
// HTML SECURITY
// --------------------------------------------------

function escapeHTML(
    value
) {

    if (
        value === null ||
        value === undefined
    ) {

        return "";

    }


    return String(value)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

}


// --------------------------------------------------
// START
// --------------------------------------------------

loadNotifications();