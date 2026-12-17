# JSX attributes that differ from HTML

JSX attributes on HTML elements that are spelled differently than in HTML, or only exist in React.
Taken from `nextjs-example-solution` (**ex**) and `nextjs-friends-solution` (**fr**).

| JSX attribute | HTML attribute | Difference | Used on | Purpose | Example file |
|---|---|---|---|---|---|
| `className` | `class` | `class` is a reserved word in JavaScript | almost all elements | CSS classes | ex, fr: `app/ui/DetailsForm.tsx` |
| `htmlFor` | `for` | `for` is a reserved word in JavaScript | `label` | links the label to the `id` of an input | ex, fr: `app/add-friend/page.tsx` |
| `defaultValue` | `value` | React only: initial value; `value` in JSX is the current value | `input`, `select` | initial value of an uncontrolled field | ex, fr: `app/ui/DetailsForm.tsx` |
| `defaultChecked` | `checked` | React only: initial state; `checked` in JSX is the current state | `input` (radio) | initially selected radio button | ex: `app/ui/invoices/edit-form.tsx` |
| `readOnly` | `readonly` | camelCase | `input` | field can be read but not edited | fr: `app/ui/DetailsForm.tsx` |
| `minLength` | `minlength` | camelCase | `input` | minimum input length | ex: `app/ui/login-form.tsx` |
| `onChange` | `onchange` | camelCase, takes a function; fires on every keystroke (like HTML `oninput`) | `input` | handler on every input change | ex, fr: `app/add-friend/page.tsx` |
| `onClick` | `onclick` | camelCase, takes a function instead of a string | `button` | click handler | ex, fr: `app/ui/FriendList.tsx` |
| `onSubmit` | `onsubmit` | camelCase, takes a function instead of a string | `form` | handler when the form is submitted | fr: `app/add-friend/page.tsx` |
| `style` | `style` | takes an object with camelCase keys, not a CSS string | `div` | inline styles, e.g. `style={{ height: ... }}` | ex: `app/ui/dashboard/revenue-chart.tsx` |
| `key` | – | React only, not rendered to the DOM | `div`, `li`, `option`, `p`, `tr` | identifies list items rendered with `map()` | ex, fr: `app/ui/FriendList.tsx` |
