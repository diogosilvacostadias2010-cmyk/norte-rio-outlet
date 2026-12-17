(() => {
    const whatsappNumber = "5521968403362";
    const previewDialog = document.querySelector(".product-preview-dialog");
    const previewImage = document.querySelector(".product-preview-image");
    const previewName = document.querySelector(".product-preview-name");
    const previewClose = document.querySelector(".product-preview-close");
    const orderDialog = document.querySelector(".order-dialog");
    const orderForm = document.querySelector(".order-form");
    const orderImage = document.querySelector(".order-product-image");
    const orderName = document.querySelector(".order-product-name");
    const orderPrice = document.querySelector(".order-product-price");
    const orderStatus = document.querySelector(".order-status");
    const orderClose = document.querySelector(".order-close");

    if (!orderDialog || !orderForm || !orderImage || !orderName || !orderPrice || !orderStatus || !orderClose) {
        console.error("O formulário do pedido não foi inicializado: faltam elementos obrigatórios no HTML.");
        return;
    }

    let selectedProduct = null;

    if (previewDialog && previewImage && previewName && previewClose) {
        document.querySelectorAll(".produto").forEach((product) => {
            const image = product.querySelector("img");
            const name = product.querySelector("h3");

            if (!image || !name) {
                return;
            }

            image.tabIndex = 0;
            image.setAttribute("role", "button");
            image.setAttribute("aria-label", `Ampliar imagem de ${name.textContent.trim()}`);

            const openPreview = () => {
                previewImage.src = image.currentSrc || image.src;
                previewImage.alt = name.textContent.trim();
                previewName.textContent = name.textContent.trim();
                previewDialog.showModal();
            };

            image.addEventListener("click", openPreview);
            image.addEventListener("keydown", (event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openPreview();
                }
            });
        });

        previewClose.addEventListener("click", () => previewDialog.close());
        previewDialog.addEventListener("click", (event) => {
            if (event.target === previewDialog) {
                previewDialog.close();
            }
        });
    }

    document.querySelectorAll(".produto").forEach((product) => {
        const button = product.querySelector(".comprar");
        const name = product.querySelector("h3");
        const price = product.querySelector(".preco");
        const image = product.querySelector("img");

        if (!button || !name || !price || !image) {
            console.error("Não foi possível preparar o pedido: faltam dados do produto.");
            return;
        }

        button.setAttribute("aria-label", `Preencher dados do pedido de ${name.textContent.trim()}`);
        button.addEventListener("click", (event) => {
            event.preventDefault();
            selectedProduct = {
                name: name.textContent.trim(),
                price: price.textContent.trim(),
                imageUrl: new URL(image.currentSrc || image.src, document.baseURI).toString()
            };
            orderImage.src = selectedProduct.imageUrl;
            orderImage.alt = name.textContent.trim();
            orderName.textContent = selectedProduct.name;
            orderPrice.textContent = selectedProduct.price;
            orderStatus.textContent = "";
            orderForm.reset();
            orderDialog.showModal();
        });
    });

    orderClose.addEventListener("click", () => orderDialog.close());
    orderDialog.addEventListener("click", (event) => {
        if (event.target === orderDialog) {
            orderDialog.close();
        }
    });

    orderForm.addEventListener("submit", (event) => {
        event.preventDefault();
        orderStatus.textContent = "";
        if (!selectedProduct) {
            orderStatus.textContent = "Selecione um produto antes de continuar.";
            return;
        }

        const formData = new FormData(orderForm);
        const value = (name) => String(formData.get(name) || "").trim();
        const complement = value("complement");
        const message = [
            "Olá! Quero fazer este pedido na NORTE RIO OUTLET:",
            `Produto: ${selectedProduct.name}`,
            `Preço informado: ${selectedProduct.price}`,
            `Foto do produto: ${selectedProduct.imageUrl}`,
            `Cliente: ${value("fullName")}`,
            "Endereço de entrega:",
            `CEP: ${value("postalCode")}`,
            `Rua: ${value("street")}, número ${value("number")}`,
            complement ? `Complemento: ${complement}` : "",
            `Bairro: ${value("neighborhood")}`,
            `Cidade/UF: ${value("city")}/${value("state").toUpperCase()}`,
            "Pode confirmar a disponibilidade e o valor da entrega?"
        ].filter(Boolean).join("\n");

        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
        window.location.assign(whatsappUrl);
    });
})();
