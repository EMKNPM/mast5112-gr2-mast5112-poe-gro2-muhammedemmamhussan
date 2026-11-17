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

## Run the application in Visual Studio Code

1. Extract the ZIP file.
2. Open Visual Studio Code.
3. Select **File > Open Folder**.
4. Open the extracted `chefs_menu_manager` folder. Open the folder that contains `package.json`, not its parent folder.
5. Select **Terminal > New Terminal**.
6. Run:

   ```bash
   npm install
   ```

7. After installation finishes, run:

   ```bash
   npx expo start
   ```

8. To open the app on a configured Android emulator, press `a` in the terminal running Expo.
9. To use Expo Go on a phone, open Expo Go and scan the QR code shown by Expo. The phone and computer should be on the same network, unless you use an Expo-supported tunnel connection.

If the emulator does not open, start the Android emulator first, wait until its home screen appears, then return to the Expo terminal and press `a`.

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

## Suggested video demonstration (5–8 minutes)

Record your screen while the app is running. Demonstrate these actions in order:

1. Introduce the Chef's Menu Manager and explain that it is the Part 3 version.
2. Add at least three menu items, using a different course for each.
3. Edit one item's name, description or price and save the changes.
4. Delete one item and show the updated menu.
5. Search for a dish by name.
6. Filter by Starter, Main Course and Dessert.
7. Clear the search and filter to show the full menu.
8. Show the total item count, average price and course counts.
9. Demonstrate validation by attempting to save an empty form or an invalid price.
10. Briefly explain the improvements made since Part 2.

Upload the recording to YouTube as **Unlisted**. Copy the video link and include it in your submission.

## Final submission checklist

- [ ] The app starts successfully.
- [ ] Add, edit, update and delete work.
- [ ] Search and course filters work.
- [ ] Clear Search & Filter works.
- [ ] All menu statistics update correctly.
- [ ] Validation and user feedback work.
- [ ] The GitHub repository contains the latest project files.
- [ ] This README and the change log are included.
- [ ] The unlisted YouTube demonstration is uploaded.
- [ ] The YouTube link is included in the submission.
