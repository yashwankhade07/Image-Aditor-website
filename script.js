let filters = {
    brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    saturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    hueRotation: {
        value: 0,
        min: 0,
        max: 360,
        unit: "deg"
    },
    Blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: "px"
    },
    grayscale: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: "%"
    },
    invert: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    }
}
const imgPlaceholder = document.querySelector(".placeholder");
const imgInput = document.querySelector("#image-input");
const canvas = document.querySelector("#image-canvas");
const resetButton = document.querySelector("#reset-btn");
const DownloadButton = document.querySelector("#download-btn");
const canvasCtx = canvas.getContext("2d");
const presetsContainer = document.querySelector(".presets");

let file = null;
let image = null;

function createFilterElem(name, unit = "%", value, min, max) {
    const div = document.createElement("div");
    div.classList.add("filter");

    const input = document.createElement("input");
    input.type = 'range';
    input.value = value;
    input.min = min;
    input.max = max;

    const p = document.createElement("p");
    p.innerText = name;

    div.appendChild(p);
    div.appendChild(input);

    input.addEventListener("input", () => {
        filters[name].value = input.value;
        addFilter();
    })

    return div;
}


const filtersElem = document.querySelector(".filters");
function createFilters() {
    Object.keys(filters).forEach(filter => {
        const filterElement = createFilterElem(filter, filters[filter].unit, filters[filter].value, filters[filter].min, filters[filter].max);
        filtersElem.appendChild(filterElement);
    });
}
createFilters()

imgInput.addEventListener("change", (event) => {
    imgPlaceholder.style.display = "none";
    canvas.style.display = "inline";
    file = event.target.files[0];
    const img = new Image();
    const imgURL = img.src = URL.createObjectURL(file);
    image = img;
    img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        canvasCtx.drawImage(img, 0, 0);
    }
})

function addFilter() {
    canvasCtx.clearRect(0, 0, canvas.width, canvas.height)
    canvasCtx.filter =
        `brightness(${filters.brightness.value}${filters.brightness.unit})
    contrast(${filters.contrast.value}${filters.contrast.unit})
    saturate(${filters.saturation.value}${filters.saturation.unit})
    hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
    blur(${filters.Blur.value}${filters.Blur.unit})
    grayscale(${filters.grayscale.value}${filters.grayscale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})`;
    canvasCtx.drawImage(image, 0, 0);
}


resetButton.addEventListener("click", () => {
    filters = {
        brightness: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        contrast: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        saturation: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        hueRotation: {
            value: 0,
            min: 0,
            max: 360,
            unit: "deg"
        },
        Blur: {
            value: 0,
            min: 0,
            max: 20,
            unit: "px"
        },
        grayscale: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%"
        },
        sepia: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%"
        },
        opacity: {
            value: 100,
            min: 0,
            max: 100,
            unit: "%"
        },
        invert: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%"
        }
    }
    addFilter();
    filtersElem.innerHTML = ""
    createFilters()
})

DownloadButton.addEventListener("click", ()=>{
    const link = document.createElement("a");
    link.download = "edited-image.png";
    link.href = canvas.toDataURL();
    link.click()
})

const presets = {
    original: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        hueRotation: 0,
        Blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    vintage: {
        brightness: 110,
        contrast: 90,
        saturation: 80,
        hueRotation: 350,
        Blur: 0,
        grayscale: 10,
        sepia: 35,
        opacity: 100,
        invert: 0
    },

    oldSchool: {
        brightness: 105,
        contrast: 85,
        saturation: 70,
        hueRotation: 10,
        Blur: 0,
        grayscale: 15,
        sepia: 25,
        opacity: 100,
        invert: 0
    },

    drama: {
        brightness: 90,
        contrast: 150,
        saturation: 120,
        hueRotation: 0,
        Blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    cinematic: {
        brightness: 95,
        contrast: 125,
        saturation: 85,
        hueRotation: 190,
        Blur: 0,
        grayscale: 5,
        sepia: 10,
        opacity: 100,
        invert: 0
    },

    noir: {
        brightness: 90,
        contrast: 140,
        saturation: 0,
        hueRotation: 0,
        Blur: 0,
        grayscale: 100,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    blackAndWhite: {
        brightness: 105,
        contrast: 115,
        saturation: 0,
        hueRotation: 0,
        Blur: 0,
        grayscale: 100,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    warm: {
        brightness: 110,
        contrast: 105,
        saturation: 120,
        hueRotation: 340,
        Blur: 0,
        grayscale: 0,
        sepia: 15,
        opacity: 100,
        invert: 0
    },

    cool: {
        brightness: 100,
        contrast: 110,
        saturation: 95,
        hueRotation: 200,
        Blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    dreamy: {
        brightness: 120,
        contrast: 85,
        saturation: 110,
        hueRotation: 0,
        Blur: 2,
        grayscale: 0,
        sepia: 10,
        opacity: 100,
        invert: 0
    },

    faded: {
        brightness: 115,
        contrast: 75,
        saturation: 65,
        hueRotation: 0,
        Blur: 0,
        grayscale: 10,
        sepia: 15,
        opacity: 100,
        invert: 0
    },

    vivid: {
        brightness: 110,
        contrast: 120,
        saturation: 170,
        hueRotation: 0,
        Blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    }
};

Object.keys(presets).forEach(presetName =>{
    const presetbtn = document.createElement("button");
    presetbtn.classList.add("preset-btn","btn")
    presetbtn.innerText = presetName;
    presetsContainer.appendChild(presetbtn);
    presetbtn.addEventListener("click", ()=>{
        const preset = presets[presetName];
        Object.keys(preset).forEach(filterName =>{
            filters[filterName].value = preset[filterName];
            addFilter();
            filtersElem.innerHTML = "";
            createFilters()
        })
    })
})