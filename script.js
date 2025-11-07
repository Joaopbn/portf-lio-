
let check = document.querySelector("#switch input");

check.addEventListener('change',()=>{
    document.documentElement.setAttribute('data-theme',
        check.checked ? 'dark' : 'light-mode'
    )
})