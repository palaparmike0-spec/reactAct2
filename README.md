1. **Which files are Client Components, and why?**
   'project-search.tsx' adn `favorite-button.tsx'. They use useState and
   respond to typing and clicks, which only work in the browser.

2. **Why is /projects not a Client Component?**
   It only reads the project data and shows it, with no state or events,
   so it can stay on the server and send less code to the browser.

3. **How does the list get from the server page to the search box?**
   The server page imports the search component and passes the projects
   array as a prop: '<ProjectSearch projects={projects}/>'.