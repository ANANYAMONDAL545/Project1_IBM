document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("locationForm");
    const hotelCards = document.querySelectorAll(".hotel-card");
    const searchInput = document.getElementById("searchInput"); // optional

    // ---------------- Hotel Data (your data pasted as-is) ----------------
    const hotelData = {
        "digha-1": {
            name: "Hotel Luxury Life",
            location: "Old Digha",
            price: "₹1500",
            description:
                "Nestled in the heart of Digha, this hotel offers luxurious rooms, a beach-facing position, and stunning views of the Bay of Bengal. Guests can enjoy fine dining, spacious banquet facilities, and exceptional service.",
            images: [
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/671521157.jpg?k=9480ea7f541cfa737f4704109be49f65fb12e8b20e36c06a47b1f86770abe396&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375777708.jpg?k=0c844aae5097ff517e62cc7e36c05f60f804c79b5eb78cffd5078d835738e36b&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/384359204.jpg?k=e028cac6dfef41c7dcbf32c5e07e79bc2efa83dca656214cacadc86899e13a6e&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375777713.jpg?k=775a2c5c5aec66e522e82d049798234985466ba064b8477a1839f28a5b0d8239&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375777424.jpg?k=f1ebcaf6b17849a80da78a65937ace57201def774e4b56a0481af7ed8423a4c9&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375708538.jpg?k=807b2bcf8555fc27ed18765b01babfe97d92d75c89c4684431280dcb2ed1df0e&o="
            ]
        },
        "digha-2": {
            name: "Hotel Luxury Life",
            location: "New Digha",
            price: "₹2000",
            description:
                "As one of Digha's premier 4-star hotels, it offers luxurious rooms, a beach-facing position, and stunning views of the Bay of Bengal. Guests can enjoy fine dining, spacious banquet facilities, and exceptional service.",
            images: [
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/671522038.jpg?k=d757dff28dc52ca18dc98482ed2b7b27f63500eba479951477ac924608dc9d1a&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/384359197.jpg?k=587c1c37814da6868da63fda4486247e701f82cb358fc447747960fc8939236e&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/384359198.jpg?k=10cc02d591eedd259398d756b55c196abc4501ee932835afa601666d13871799&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375708540.jpg?k=a36c13ed26a8aeaa3c0dac8e38908a2196e30e9b4a36a5e395698637e25a7016&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375708544.jpg?k=eff0ca3c55ca34700f46316b776d87abc825ac4bb3d5f67b9453b71b0a548333&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375708566.jpg?k=a44a057d71932d31dab9970bec89dbc5d4005ddb455e930f5365649ee2420101&o="
            ]
        },
        "mumbai-1": {
            name: "Hotel Luxury Life",
            location: "Andheri East, Mumbai",
            price: "₹3500",
            description:
                "As one of Mumbai's premier 4-star hotels, it offers luxurious rooms, a beach-facing position, and stunning views of the Bay of Bengal. Guests can enjoy fine dining, spacious banquet facilities, and exceptional service.",
            images: [
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/671520892.jpg?k=13b1840db6299bd5e420f6e4aa4db9ffa7a85e2db01e49259379302a1d21a317&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/384357983.jpg?k=caffb0428160f6091a813e98f5c998ad1e6caa1a75f78e4d4d894566231b5655&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375708557.jpg?k=499de18456982356bfe287e4cd3adf17a216b03504bb5e97dd4efd5023accd6f&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375708586.jpg?k=0f32979cddfe0bc8f37e431e0f41f7a7fe008aebfa565770d94ede459b2a77cf&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375708578.jpg?k=fdd0b8d3c46a191ed31f26c427ec64da432e07c280683a24a280db5ce77e9cd8&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375708575.jpg?k=ab6416f80609170759ee75f3550146002441d970d304c17fc6d9709fa6682a95&o="
            ]
        },
        "mumbai-2": {
            name: "Hotel Luxury Life",
            location: "Mumbai",
            price: "₹4000",
            description:
                "As one of Mumbai's premier 5-star hotels, it offers luxurious rooms, a beach-facing position, and stunning views of the Bay of Bengal. Guests can enjoy fine dining, spacious banquet facilities, and exceptional service.",
            images: [
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/671521228.jpg?k=41c7ef776235cbb05e88837dfe4716e8bdcef3970be288e0c1576b17e1b3e61c&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/384358709.jpg?k=c2f6612359efe7a46714048fd2fa0e0f54c1b66adb3f30b2f5454873c8cf7655&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375708590.jpg?k=378616d7eb286bcc62e26005b1bdb07f125897e1dcfeeadae9b22a12a5e50702&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375708592.jpg?k=d68f501e67ef84863c4b38a820405207c61dad6b714c8afe08031c76818c34f0&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/384357991.jpg?k=a92a76318f0a3f7d298c522e9f03dbd5cf5fcacba2c7cdddd150d11f12e86a70&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/384358700.jpg?k=bb0e3dac941ceea6bbc1b0abe7b7da6dccaefe1b12dbc739343a2d7ad0318f12&o="
            ]
        },
        "puri-1": {
            name: "Hotel Luxury Life",
            location: "Lord Jagannath Temple, Puri",
            price: "₹2000",
            description:
                "As one of Puri's premier 5-star hotels, it offers luxurious rooms, a beach-facing position, and stunning views of the Bay of Bengal. Guests can enjoy fine dining, spacious banquet facilities, and exceptional service.",
            images: [
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/671520910.jpg?k=88d4e6fce5c290e8a3268e7dc9949ad836714c4b7b495ad4dceb39e0b8559e53&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375722228.jpg?k=95c1738e73b7b1e97ada583b2735f4909641778712930ee43a4ebc1e48050f80&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/384359204.jpg?k=e028cac6dfef41c7dcbf32c5e07e79bc2efa83dca656214cacadc86899e13a6e&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375777843.jpg?k=3be9085f6ffb3898e96846f46198ddfe4ab3009b4669105f3dbabc605f3982f3&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375708526.jpg?k=b1e005a1418a022a386d58e482f74cd2f3cede1e59d1a68177faebe95dc9d577&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375708566.jpg?k=a44a057d71932d31dab9970bec89dbc5d4005ddb455e930f5365649ee2420101&o="
            ]
        },
        "puri-2": {
            name: "Hotel Luxury Life",
            location: "Lord Jagannath Temple, Puri",
            price: "₹2000",
            description:
                "This 5-star resort boasts 90 beautifully appointed rooms and suites with breathtaking views of the Bay of Bengal. Enjoy fine dining at one of three exceptional F&B outlets, relax at the spa, or unwind by the swimming pool.",
            images: [
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/671523878.jpg?k=d230ec1caaf638b3ed91ba95c443b554c13f76c64d57d7b229a7b13a2ee02fcc&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/384359197.jpg?k=587c1c37814da6868da63fda4486247e701f82cb358fc447747960fc8939236e&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/384359198.jpg?k=10cc02d591eedd259398d756b55c196abc4501ee932835afa601666d13871799&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/644480091.jpg?k=c0c8202bc1b4071f9199c337787caeb98d8da8848995f7829403deeb3acaff7d&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/645591185.jpg?k=17cc324ec0b9b5115d3745009266456f5e6e4ec27b699a00a5faa881d835bc8d&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/284611255.jpg?k=bd5656d40c4492d691ee8886cc7600981dad3fe813459c5d2d6e1bc4340814a8&o="
            ]
        },
        "goa-1": {
            name: "Hotel Luxury Life",
            location: "Front Beach, Goa",
            price: "₹3500",
            description:
                "Enjoy a luxurious stay at this beachfront property with stunning views of the Arabian Sea. The hotel features a swimming pool, spa, and multiple dining options.",
            images: [
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/589452904.jpg?k=20191014a22032db103a2b8aed07e5e7898485cd762abe4103d6d44f6e37d7d3&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375777708.jpg?k=0c844aae5097ff517e62cc7e36c05f60f804c79b5eb78cffd5078d835738e36b&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/384359204.jpg?k=e028cac6dfef41c7dcbf32c5e07e79bc2efa83dca656214cacadc86899e13a6e&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/156162459.jpg?k=f1123fdc92a9afe2a7693f2ad9d2c1877ee8de3f12c6ad0779b265519662da12&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/284262207.jpg?k=b94e410c97636ba6944d92ff09592a9bdaac909e52dfe6e8b4d499d879f2540f&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/144820945.jpg?k=f73c73417444839bd1806058a912558fb2f5e87a40546427afd88729bdc23743&o="
            ]
        },
        "goa-2": {
            name: "Hotel Luxury Life",
            location: "Front Beach, Goa",
            price: "₹3200",
            description:
                "This luxury collection resort features 246 rooms and suites with private outdoor spaces, six dining venues, a wellness center, and a multi-level outdoor pool.",
            images: [
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/436698221.jpg?k=56fa10de74fea26e8daaf5eda90d0f6b801b67219e3edf8fda8bb035f7864c2e&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/384359197.jpg?k=587c1c37814da6868da63fda4486247e701f82cb358fc447747960fc8939236e&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/384359198.jpg?k=10cc02d591eedd259398d756b55c196abc4501ee932835afa601666d13871799&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/284611152.jpg?k=8182ff2345bc60cf5f65896c0a1072d9c4ae6b4a84bdbd32d5f5ac96e80eed9a&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/284611246.jpg?k=f92f19c72a4b676db243006d9c78d8c99b6245e35d98a05200a305ba521f7fea&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/284611263.jpg?k=763cceb2262703dfe99239c53f14c79cc3162b98b3f4d90a08228a62cdc0b459&o="
            ]
        },
        "goa-3": {
            name: "Hotel Luxury Life",
            location: "North Goa",
            price: "₹3500",
            description:
                "Spread across 56 acres of landscaped gardens, this Mediterranean-style resort sits along a private beach overlooking the Arabian Sea. It boasts golfing facilities, a full spa, and outdoor pool.",
            images: [
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/669073457.jpg?k=0478e489e9c1a88d0a3fbec96d016decf7805694cd66097106ea0bdbb3ba27a4&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/384357983.jpg?k=caffb0428160f6091a813e98f5c998ad1e6caa1a75f78e4d4d894566231b5655&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375708557.jpg?k=499de18456982356bfe287e4cd3adf17a216b03504bb5e97dd4efd5023accd6f&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/147276597.jpg?k=266b51e1b01a23d29abfbde1df453a94ae67af14df46122d9483d5d0d613aef8&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/284611032.jpg?k=babae6608653d45fd950aa116bdf9abb5520182225dd827f62a7c3fc8dd1858f&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/645591135.jpg?k=7c8a49b0835067b4aeb0f4a8f97299b5ef7f306c140ba3589c760ba0a8f8e8fb&o="
            ]
        },
        "maldives-1": {
            name: "Hotel Luxury Life",
            location: "Great Atoll, Maldives",
            price: "₹5000",
            description:
                "Enjoy fine dining experiences at this resort with multiple restaurants and bars serving exquisite cuisine. The overwater villas offer direct access to the crystal clear lagoon.",
            images: [
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/436698223.jpg?k=6bb984b99c0f6f656456b53edb93890dab763aab2fd76925b45ce54f9df41011&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/384358709.jpg?k=c2f6612359efe7a46714048fd2fa0e0f54c1b66adb3f30b2f5454873c8cf7655&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375708590.jpg?k=378616d7eb286bcc62e26005b1bdb07f125897e1dcfeeadae9b22a12a5e50702&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/156617482.jpg?k=954b46840e02448517c77ad56181bc0509471e8d9ce3ff82e1ccef2941ad384b&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/156162455.jpg?k=711e0a453bf3b0394d5aadff3f64f74b231aa8a099ed51985567671286bc1934&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/284611251.jpg?k=3e1cff3553bd54c2c81ba7bb50dd4ca37202e9a0952c5e7e4c75f1ebbd32ebb2&o="
            ]
        },
        "maldives-2": {
            name: "Hotel Luxury Life",
            location: "Dhaalu Atoll, Maldives",
            price: "₹4500",
            description:
                "This resort features luxurious villas, sumptuous cuisines, and personalized service, with opportunities to create unique island experiences. Located on two pristine islands in Dhaalu Atoll.",
            images: [
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/437062579.jpg?k=a7d07dcdbd00019a2c29eee56cd6e1f76a041c0ae9ac542e03cd025694b40491&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375722228.jpg?k=95c1738e73b7b1e97ada583b2735f4909641778712930ee43a4ebc1e48050f80&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/384359204.jpg?k=e028cac6dfef41c7dcbf32c5e07e79bc2efa83dca656214cacadc86899e13a6e&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/436670289.jpg?k=5c3584a9d4d30f8eac98dc849ee0d22717148cf4b5a27515bd26e8c8d83e4a14&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/436670400.jpg?k=f7ba676250fa0711a7eead87b732872e8bfa7183e4c3fb451f6cdc798676640d&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/436698222.jpg?k=ad3b56540089b0452260e77cc587a557254051d6ac02748867a584784df75bad&o="
            ]
        },
        "maldives-3": {
            name: "Hotel Luxury Life",
            location: "Noonu Atoll, Maldives",
            price: "₹5500",
            description:
                "This 5-star resort boasts spacious private pool sanctuaries and ultra-luxe residences, featuring the world's first oceanic underwater restaurant and wine cellar.",
            images: [
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/437062653.jpg?k=03d91caf654ebaf10b3035390d9ab6a6f2f1025899794da0cc8de83f86406156&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/375777708.jpg?k=0c844aae5097ff517e62cc7e36c05f60f804c79b5eb78cffd5078d835738e36b&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/384359197.jpg?k=587c1c37814da6868da63fda4486247e701f82cb358fc447747960fc8939236e&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/436670332.jpg?k=b2d28a2cb43101d8c647aadd5846d8546c8f26667935b2a0416ca49d64457a4c&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/436698258.jpg?k=445820003c30d0c09ccf3de3b55911cdaa772c3ab781024d982cc7f0c3e8ab96&o=",
                "https://cf.bstatic.com/xdata/images/hotel/max1024x768/437058995.jpg?k=ecdb2c4cf01b393dd483dd0270a2404eb63452bc757064e73f67b79f7af34e21&o="
            ]
        }
    };

    // --------------- Utilities ---------------
    const rs = (v) => Number(String(v).replace(/[^\d]/g, "")) || 0; // rupee->number

    function getDataById(id) {
        const d = hotelData[id];
        if (!d) return null;
        return {
            id,
            name: d.name || "Hotel",
            location: d.location || "",
            price: rs(d.price),
            priceText: typeof d.price === "string" ? d.price : `₹${d.price}`,
            description: d.description || "",
            images: Array.isArray(d.images) && d.images.length ? d.images : []
        };
    }

    function extractHotelData(card) {
        const id = card.getAttribute("data-id") || "";
        const location = card.getAttribute("data-location") || "";
        const name =
            card.querySelector(".hotel-name")?.textContent.trim() ||
            getDataById(id)?.name ||
            "Hotel";
        const img =
            card.querySelector(".hotel-image img")?.src ||
            getDataById(id)?.images?.[0] ||
            "";
        const priceText =
            card.querySelector(".hotel-price")?.textContent ||
            getDataById(id)?.priceText ||
            "₹0";
        const price = rs(priceText);
        return { id, name, location, image: img, price, priceText };
    }

    // --------------- Filter (checkbox + optional text search) ---------------
    function applyFilters() {
        const selectedLocations = form
            ? Array.from(form.querySelectorAll("input[name='location']:checked")).map(
                (i) => i.value
            )
            : [];

        const q = searchInput ? searchInput.value.trim().toLowerCase() : "";

        hotelCards.forEach((card) => {
            const loc = (card.getAttribute("data-location") || "").toLowerCase();
            const name =
                card.querySelector(".hotel-name")?.textContent.trim().toLowerCase() ||
                "";

            const matchLocation =
                selectedLocations.length === 0 ||
                selectedLocations.includes(card.getAttribute("data-location"));

            const matchSearch =
                q === "" || name.includes(q) || loc.includes(q) || (card.dataset.id || "").toLowerCase().includes(q);

            card.style.display = matchLocation && matchSearch ? "block" : "none";
        });
    }

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            applyFilters();
        });
        // also update instantly when checkbox toggled
        form.addEventListener("change", applyFilters);
    }
    if (searchInput) {
        searchInput.addEventListener("input", applyFilters);
    }

    // --------------- Modal Elements ---------------
    const modal = document.getElementById("hotelModal");
    const closeBtn = modal?.querySelector(".close-modal");
    const confirmBookingBtn = document.getElementById("confirmBooking");
    const mainImage = document.getElementById("mainImage");
    const modalHotelName = document.getElementById("modalHotelName");
    const modalLocation = document.getElementById("modalLocation");
    const modalPrice = document.getElementById("modalPrice");
    const modalDesc = document.getElementById("modalDescription"); // optional
    const galleryThumbs = document.querySelector(".gallery-thumbnails");

    const checkInInput = document.getElementById("checkIn");
    const checkOutInput = document.getElementById("checkOut");
    const guestCountEl = document.getElementById("guestCount");
    const increaseGuests = document.getElementById("increaseGuests");
    const decreaseGuests = document.getElementById("decreaseGuests");

    let selectedHotel = null;
    let guestCount = 1;

    // --------------- Open Modal (event delegation; works after filtering) ---------------
    document.addEventListener("click", (e) => {
        const btn = e.target.closest(".book-now");
        if (!btn) return;
        
        e.preventDefault();
        const card = btn.closest(".hotel-card");
        if (!card || !modal) return;

        const id = card.getAttribute("data-id");
        const data = getDataById(id);
        // Prefer rich data from hotelData; fallback to card
        selectedHotel = data
            ? {
                id: data.id,
                name: data.name,
                location: data.location,
                price: data.price,
                image: data.images[0] || "",
                images: data.images,
                description: data.description
            }
            : {
                ...extractHotelData(card),
                images: [extractHotelData(card).image],
                description: ""
            };

        fillModal(selectedHotel);
        modal.classList.add("active");
    });

    // --------------- Close Modal ---------------
    if (closeBtn && modal) {
        closeBtn.addEventListener("click", () => modal.classList.remove("active"));
    }
    window.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("active");
    });

    // --------------- Guest Counter ---------------
    function updateGuest(n) {
        guestCount = Math.max(1, n);
        if (guestCountEl) guestCountEl.textContent = String(guestCount);
    }
    if (increaseGuests) increaseGuests.addEventListener("click", () => updateGuest(guestCount + 1));
    if (decreaseGuests) decreaseGuests.addEventListener("click", () => updateGuest(guestCount - 1));

    // --------------- Confirm Booking ---------------
    if (confirmBookingBtn) {
        confirmBookingBtn.addEventListener("click", () => {
            if (!selectedHotel) return;

            const checkIn = checkInInput?.value || "";
            const checkOut = checkOutInput?.value || "";
            const guests = Number(guestCountEl?.textContent || "1");

            if (!checkIn || !checkOut) {
                alert("Please select both check-in and check-out dates.");
                return;
            }
            if (new Date(checkOut) <= new Date(checkIn)) {
                alert("Check-out must be after check-in.");
                return;
            }

            const nights = dayDiff(checkIn, checkOut);
            const total = (selectedHotel.price || 0) * nights;

            const payload = {
                hotelId: selectedHotel.id,
                hotelName: selectedHotel.name,
                location: selectedHotel.location,
                pricePerNight: selectedHotel.price,
                mainImage: selectedHotel.image,
                checkIn,
                checkOut,
                guests,
                nights,
                total,
                visitorName: "",
                email: "",
                phone: ""
            };
            localStorage.setItem("luxstay_booking", JSON.stringify(payload));

            confirmBookingBtn.classList.add("fade-out");
            setTimeout(() => {
                window.location.href = "bookingForm.html";
            }, 1000);
        });
    }

    // --------------- Helpers ---------------
    function fillModal(hotel) {
        if (!modal) return;
        if (modalHotelName) modalHotelName.textContent = hotel.name || "Hotel";
        if (modalLocation) modalLocation.textContent = hotel.location || "";
        if (modalPrice) modalPrice.textContent = `₹${rs(hotel.price)} per night`;
        if (modalDesc) modalDesc.textContent = hotel.description || "";
        if (mainImage) mainImage.src = hotel.image || "";

        if (galleryThumbs) {
            galleryThumbs.innerHTML = "";
            const imgs = (hotel.images && hotel.images.length ? hotel.images : [hotel.image]).slice(0, 6);

            imgs.forEach((src, i) => {
                const wrap = document.createElement("div");
                wrap.className = "gallery-thumb" + (i === 0 ? " active" : "");
                wrap.innerHTML = `<img src="${src}" alt="thumb">`;
                wrap.addEventListener("click", () => {
                    if (mainImage) mainImage.src = src;
                    galleryThumbs.querySelectorAll(".gallery-thumb").forEach((el) => el.classList.remove("active"));
                    wrap.classList.add("active");
                });
                galleryThumbs.appendChild(wrap);
            });
        }

        // Reset Inputs
        if (checkInInput) checkInInput.value = "";
        if (checkOutInput) checkOutInput.value = "";
        updateGuest(1);
    }

    function dayDiff(a, b) {
        const d1 = new Date(a),
            d2 = new Date(b);
        return Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24));
    }

    // Initial state
    applyFilters();
});
