# The academy, schools and contact

## Move the academy to its own address

`academy.clover-notebook.net` is planned. Every link to the academy is `academyLink` in `build.js`, so change it there. Keep a page at `/academy/` that leads to the new address.

## The preview of the skill tree

`/academy/#tree` shows the main chapters that are planned, and says all along that they aren't available yet. `skill-tree.js` has the chapters, their places and what each builds on, and `tree` in each language has their names. `site/magicTree.js` draws the tree around them and lights the chapters one after the other. The lessons aren't in this repository.

## The form for schools

Nothing is sent by the website. The form writes an email, and the visitor sends it from their own app. `site/schools.txt` is JetBrains' open list of schools (MIT), with towns and websites from [ROR](https://ror.org) (CC0) for about half of them. It only helps to fill in the form and to see whether an email address belongs to the school. Many schools aren't in it, so never refuse one. `node update-schools.js` makes the file again: change the commits in it for newer lists. `school-places.js` decides which place belongs to a school, and leaves it out in doubt.

## The contact address

**Never write the contact address** in this repository, not in a comment or a commit message either: spam bots search all of it. `pages/contact.html` shows a C program that prints it, and `site/contact.js` reads the program once a visitor presses Run. To change the address, change the program and `site/address.js`, from which the form for schools gets it in the same way.

---

[All guides](../README.md#work-on-it)
