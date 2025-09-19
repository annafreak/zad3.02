function createProduct(productData = {}) {
    const {
        name = '',
        description = '',
        price = 0,
        productCode = '',
        available = true,
        onSale = false,
        isNew = false,
        recommended = false,
        quantity = 0,
        rating = 0,
        reviewsCount = 0,
        userCategory = null,
        preferredVariant = undefined,
        tags = []
    } = productData;

    return {
        name,
        description,
        price,
        productCode,
        available,
        onSale,
        isNew,
        recommended,
        quantity,
        rating,
        reviewsCount,
        userCategory,
        preferredVariant,
        tags
    };
}

function createNewProduct() {
    return createProduct({
        name: "Nowy produkt",
        price: 0,
        quantity: 0,
        available: false,
        tags: ['nowy']
    });
}

function updateProductAvailability(product, isAvailable) {
    if (typeof isAvailable !== 'boolean') {
        throw new Error('Dostępność musi być wartością logiczną');
    }

    return {
        ...product,
        available: isAvailable
    };
}

function setUserCategory(product, category) {
    if (category !== null && typeof category !== 'string') {
        throw new Error('Kategoria musi być ciągiem znaków lub null');
    }

    return {
        ...product,
        userCategory: category
    };
}

function demonstrateProductScenarios() {
    console.log("=== DEMONSTRACJA RÓŻNYCH SCENARIUSZY ===");

    console.log("\n1. Podstawowy produkt:");
    const basicProduct = createProduct({
        name: "Laptop Gamingowy",
        description: "Wydajny laptop do gier",
        price: 3499.99,
        productCode: "LT-GM-2023",
        quantity: 10,
        rating: 4.5,
        reviewsCount: 24
    });
    console.log(basicProduct);

    console.log("\n2. Produkt ze specjalnymi statusami:");
    const featuredProduct = createProduct({
        name: "Smartphone Flagship",
        price: 2999.99,
        available: true,
        onSale: true,
        isNew: true,
        recommended: true,
        quantity: 5,
        rating: 4.8,
        reviewsCount: 153,
        tags: ['flagowy', 'promocja', 'nowość']
    });
    console.log(featuredProduct);

    console.log("\n3. Produkt z opcjonalnymi danymi:");
    const productWithOptionalData = createProduct({
        name: "Słuchawki Bezprzewodowe",
        price: 299.99,
        userCategory: "Elektronika",
        preferredVariant: "czarne"
    });
    console.log(productWithOptionalData);

    console.log("\n4. Produkt z brakującymi danymi:");
    const productWithMissingData = createProduct({
        name: "Produkt Testowy"
    });
    console.log("userCategory:", productWithMissingData.userCategory);
    console.log("preferredVariant:", productWithMissingData.preferredVariant);

    console.log("\n5. Aktualizacja dostępności:");
    const unavailableProduct = createProduct({
        name: "Konsola Game",
        price: 1999.99,
        available: false
    });
    console.log("Przed aktualizacją:", unavailableProduct.available);
    const updatedProduct = updateProductAvailability(unavailableProduct, true);
    console.log("Po aktualizacji:", updatedProduct.available);

    console.log("\n6. Zarządzanie kategorią użytkownika:");
    const productWithoutCategory = createProduct({
        name: "Tablet",
        price: 899.99
    });
    console.log("Bez kategorii:", productWithoutCategory.userCategory);
    const withCategory = setUserCategory(productWithoutCategory, "Elektronika");
    console.log("Z kategorią:", withCategory.userCategory);
    const withoutCategory = setUserCategory(withCategory, null);
    console.log("Świadomie usunięta kategoria:", withoutCategory.userCategory);
}

demonstrateProductScenarios();

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        createProduct,
        createNewProduct,
        updateProductAvailability,
        setUserCategory,
        demonstrateProductScenarios
    };
}