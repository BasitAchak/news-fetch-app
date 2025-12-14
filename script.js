function fetch_and_display() {

    fetch("https://api.webz.io/newsApiLite?token=b2d23044-d4ff-484f-ae9e-fcead8575798&q=Headlines")
        .then(response => response.json())
        .then(data => {

            document.getElementsByClassName("main")[0].innerHTML =
                data.posts.map(item => {
                    return `
                        <div class="card">
                            <div class="inner">
                                <span>Author:</span>
                                <p>${item.authACor || "Unknown"}</p>
                            </div>

                            <div class="inner">
                                <span>Heading:</span>
                                <p>${item.title}</p>
                            </div>

                            <div class="inner">
                                <span>Link:</span>
                                <a href="${item.url}" target="_blank">
                                    Read Full News
                                </a>
                            </div>
                        </div>
                    `;
                }).join("");
        })
        .catch(error => {
            alert("Failed to fetch news!");
            console.error(error);
        });
}
