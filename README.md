# Movie Search Project

This is a simple front-end only webpage, that uses OMDB's api for access to a movie database, and uses user input to search and find a maximum of 10 results when the user presses enter or presses the "Go" button.

## Context
This is one of the projects designed by ChatGPT, to help me learn fullstack web development.

## Tools/Tech Used
I used Vite to build and compile my project. It updates the webpage as I work, keeping state variables through updates interestingly. It runs locally on port 5137 or smthn.
I obviously used react, but react features I felt were limited, I really only used useState, I'm not sure what else is there. 
I used basic CSS, mainly Flexbox, to organize the page, and I think it looks very simple, but neat.
In addition, the data was pulled using the vanilla fetch API, and async/await syntax. Async and await felt super clean to use, feels like synchronous code.

-------------------------------------

## Afterthoughts
I felt like I really learned the basics of React much better than just copying the starter React project of TicTacToe. However, I know I barely tapped into any features, like spreading components, other parts of the library (i really only used useState). So that part reamins a mystery to me, which I don't like, I don't know if the other projects chat designed for me will teach me it.
Also, error handling still remains a bit confusing (I didn't differentiate errors). Technically, my fetch requests could have a glitch, where if the user requests different titles at different times, and an earlier one takes longer, that one would override the movies state. So cancelling past fetch requests could be a thing.
Also, I guess useCallback could optimize functions so it doesn't lead to unneccesary re-rendering? I don't really get how it applies. 
My poster, if unable to render, could have a placeholder image. In addition, CSS remains an area of potential improvement for me, as I am not experienced, and feel confused on how to create a clean UI. Tailwind could be used in the future as well.
I don't really like the EmptyBar logic, i feel like it's messy (especially in the middle of the moviessearch function), and overcomplicated. There is probably a way to derive it or something, and I feel like it does lead to unnecessary rerendering.

per deepseek:
 right now, every time you type in the input, searchTerm changes → component re-renders → new searchMovies function is created.
You pass this function as onClick={searchMovies}. The button's onClick gets a new function reference each time. That’s fine for a button. No real problem here.

Where useCallback would help:

If you passed searchMovies down to a child component that uses React.memo (to avoid re-rendering unnecessarily).

If you used searchMovies inside a useEffect dependency array (without useCallback, the effect would run on every render).

For your app: You don't need it. It’s a premature optimization. Only use useCallback when you have a performance issue caused by inline functions.

Takeaway: useCallback is for passing stable function references. In your current project, skipping it is correct.

-----
i dont think that means anything for me, as the only time it rerenders is when the function's dependencies rerender, which is neccesary, so yeah.



