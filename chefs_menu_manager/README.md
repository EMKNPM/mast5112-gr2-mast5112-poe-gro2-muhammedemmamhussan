# Chef's Menu Manager — Part 3

A React Native mobile application built with Expo. This project extends the Part 2 Chef's Menu Manager with editing, searching, filtering and menu statistics.

## Features

### Manage menu items
- Add a dish with its name, description, course and price.
- Edit an existing dish. The form is filled with the selected dish's current details.
- Save changes to update the menu immediately.
- Delete a dish after confirming the action.

### Search and filter
- Search menu items by dish name.
- Filter the menu by Starter, Main Course or Dessert.
- Combine a name search with a course filter.
- Clear both controls to show the full menu again.

### Menu statistics
- Total number of menu items.
- Average price of all menu items.
- Number of items in each course.
- Statistics update when items are added, edited or deleted.

### Validation and usability
- Dish name, description and price are required.
- Price must be a valid number greater than zero.
- Inline validation messages identify fields that need attention.
- Confirmation messages provide feedback after adding or updating an item.
- Delete actions require confirmation.
- The layout uses consistent colours, spacing and reusable styles.

## Requirements

- Node.js LTS
- Visual Studio Code
- Internet connection for the first dependency installation
- Android emulator, Expo Go on an Android phone, or another supported Expo development target


## Testing checklist

Use these steps to check the main requirements before recording the demonstration:

1. Add a Starter called `Garlic Bread`, description `Toasted bread with garlic butter`, price `45`.
2. Add a Main Course called `Chicken Alfredo`, description `Creamy pasta with grilled chicken`, price `125`.
3. Add a Dessert called `Chocolate Cake`, description `Chocolate sponge cake`, price `60`.
4. Confirm that the statistics show 3 total items and an average price of R76.67.
5. Search for `Chicken` and confirm that Chicken Alfredo is displayed.
6. Select `Dessert` in the course filter and confirm that Chocolate Cake is displayed.
7. Press **Clear Search & Filter** and confirm that all three items return.
8. Edit Chicken Alfredo's price to `135` and save. Confirm the displayed price and average price change.
9. Delete Garlic Bread and confirm the deletion. Confirm that the total count and course count update.
10. Try to save a blank form and a price of `0`. Confirm that validation prevents the item from being saved.

## Data storage note

Menu items are held in application state while the app is running. They are not saved permanently. Restarting the application resets the menu. The assignment brief does not require a database or permanent storage.

## Change log: Part 2 to Part 3

- Kept the original Expo and React Native project structure.
- Kept the original menu fields: dish name, description, course and price.
- Added an edit mode that loads an existing item's details into the form.
- Added update functionality to save changes to an existing item.
- Improved deletion confirmation and list updates.
- Added search by dish name.
- Added course filters for All, Starter, Main Course and Dessert.
- Added a control to clear the search and filter.
- Added total item count and average menu price.
- Added item counts for each course.
- Improved validation with inline error messages.
- Improved layout consistency, accessibility labels and keyboard handling.
- Organised repeated visual styling in a central StyleSheet.



