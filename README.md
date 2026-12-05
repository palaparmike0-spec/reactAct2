Why do we "await params" in Next.js 16?
    - it is becuase params is a promise instead of a plain object. Routes values may not be ready when the page is rendering so we write const {slug} = await params. It is needed in an async component to get the real value.

When does "loading.tsx" show, and when does"error.tsx" show?
    - The loading.ts shows when the page is still loading during the delay written in the code. Error.tsx appears when something in the code has an error while rendering. It replaces the page with an errir message and try again button.

Why must "error.tsx" starts with "use client"?
    - It starts with the use client because the errors only work in client components. Try again button also needs a click handler which is a server component doesnt have.