// grab the buttons and input fields
// add event listeners for form input and button to correlate
// check availability of form inputs
// if form inputs available, manipulate the paragraph text content

const formInput = document.getElementById('form-input')
const btn = document.getElementById('form-button')
const joke = document.getElementById('joke')
const punchline = document.getElementById('punchline')


btn.addEventListener('click', async (e) => {
    e.preventDefault();
    const jokeType = formInput.value.trim().toLowerCase();
    // console.log(e)
    if (jokeType === ''){
        joke.textContent = 'Type a joke type to get a joke!'
        punchline.textContent = ''
        console.log(joke)
        return;
    }
    

    try{
        const response = await fetch(`https://official-joke-api.appspot.com/jokes/${jokeType}/random`)
        
        if(!response.ok){
            throw new Error('This joke type cannot be found!')
        }

        const data = await response.json()
        const jokeData = data[0]
        joke.innerHTML = `<span style='color: green;'>Joke:</span> ${jokeData.setup}`
        punchline.innerHTML = `<span style='color: green;'>Joke:</span> ${jokeData.punchline}`

    }catch(error){
        joke.textContent = `no joke found for this type: ${jokeType}. Try "programming", "general", or "knock-knock".`
        punchline.textContent = ``
    }finally{
        console.log('thank you for using our site, welcome again')
    }
    
})