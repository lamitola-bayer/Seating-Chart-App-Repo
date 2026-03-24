# Seating Chart Management Application

A web-based application for managing office seating assignments. This application allows administrators and team leads to view, assign, move, and release seats based on team allocations.

## Features

### User Roles

1. **Administrator**
   - Full access to view and edit all seating data
   - Can view all teams and filter by any team
   - Can perform all actions: assign, move, edit, and release any seat

2. **Team Lead**
   - Restricted access based on their team
   - Can only view seats assigned to their TeamGroup
   - Can only edit records for their own team's seats

### Core Functionality (Priority Order)

1. **View Team Seats** (Priority 1)
   - Default view shows all seats for the logged-in user's team
   - Searchable by occupant name or Cube ID
   - Filterable by Floor and Space Type
   - Sortable columns (click on column headers)

2. **Find and Assign Open Seats** (Priority 2)
   - Click "Open Seats" button to filter to available seats only
   - Click "Assign" on any empty seat to assign an occupant
   - Enter occupant name and optional comments

3. **Move Occupants** (Priority 3)
   - Click the move icon on any occupied seat
   - Select from available seats within the same team
   - Filter available seats by floor
   - Automatically clears old seat and assigns new seat

4. **Release Seats** (Priority 4)
   - Click the release icon on any occupied seat
   - Confirms before removing the occupant
   - Team assignment remains unchanged

## Getting Started

### Option 1: Open Directly in Browser (Manual Data Load)

1. Simply double-click `index.html` to open in your default browser
2. The application will load with sample data
3. Click "Load Data" button to import your Excel file
4. Select your role (Administrator or Team Lead) and login

### Option 2: Use a Local Server (Recommended - Auto-loads Excel)

For the best experience with **automatic Excel file loading**:

```bash
# Using Python (run from the seating-chart-app folder)
cd seating-chart-app
python -m http.server 8000

# Using Node.js (if you have npx)
npx serve .

# Using PHP
php -S localhost:8000

# Using VS Code Live Server extension
# Right-click index.html -> "Open with Live Server"
```

Then open `http://localhost:8000` in your browser.

**The app will automatically load `SeatingChart_Tools_App.xlsx` from the parent directory!**

### Option 3: Deploy to a Web Server

For production deployment, upload the following files to your web server:
- `seating-chart-app/index.html`
- `seating-chart-app/styles.css`
- `seating-chart-app/app.js`
- `SeatingChart_Tools_App.xlsx` (in the parent directory, or update the path in `app.js`)

## Configuration

### Changing the Default Data File Path

In `app.js`, find the `CONFIG` section near the bottom of the file:

```javascript
const CONFIG = {
    // Path to the default Excel file to load on startup
    // Change this path to match your deployment location
    defaultDataFile: '../SeatingChart_Tools_App.xlsx',
    
    // Set to true to auto-load the Excel file on startup
    // Set to false to use sample data instead
    autoLoadExcel: true
};
```

- **defaultDataFile**: Change this path to match where your Excel file is located relative to the `index.html` file
- **autoLoadExcel**: Set to `false` if you want to always start with sample data

## Loading Your Data

### From Excel File

1. Click "Load Data" in the navigation bar
2. Select your Excel file (.xlsx format)
3. The file should have the following columns:
   - Floor
   - SpaceType
   - CubeID
   - Occupant
   - TeamGroup
   - Status (optional)
   - Comment (optional)
   - LastUpdated (optional)

### Using Sample Data

1. Click "Load Data" in the navigation bar
2. Click "Load Sample Data" button
3. Sample data will be loaded for demonstration

## Exporting Data

1. Click "Export" in the navigation bar
2. An Excel file will be downloaded with all current seating data
3. File will be named `SeatingChart_Export_YYYY-MM-DD.xlsx`

## User Interface Guide

### Stats Cards
- **Total Seats**: Number of seats visible based on current filters
- **Occupied**: Number of seats with assigned occupants
- **Available**: Number of empty seats
- **Teams**: Number of unique teams in the current view

### Filters
- **Search**: Filter by occupant name or Cube ID
- **Floor**: Filter by building floor
- **Space Type**: Filter by Cube, Office, or Flex
- **Team Group**: Filter by team (Admin only)
- **All Seats / Open Seats**: Toggle between all seats and available seats only

### Table Actions
- **Assign** (green button): Assign an occupant to an empty seat
- **Move** (blue icon): Move an occupant to a different seat
- **Edit** (yellow icon): Edit seat details
- **Release** (red icon): Remove occupant from seat

## Technical Details

### Technologies Used
- HTML5
- CSS3 (with Bootstrap 5.3)
- JavaScript (Vanilla JS)
- SheetJS (XLSX) for Excel file handling

### Browser Compatibility
- Chrome (recommended)
- Firefox
- Edge
- Safari

### Data Storage
- Data is stored in browser memory during the session
- Changes are not persisted to the original file automatically
- Use the Export feature to save changes to a new Excel file

## File Structure

```
seating-chart-app/
├── index.html      # Main HTML file
├── styles.css      # Custom styles
├── app.js          # Application logic
└── README.md       # This file
```

## Customization

### Adding More Teams
Teams are automatically populated from the data source. Simply add new TeamGroup values in your Excel file.

### Changing Items Per Page
In `app.js`, modify the `itemsPerPage` value in the `AppState` object:
```javascript
const AppState = {
    // ...
    itemsPerPage: 20,  // Change this value
    // ...
};
```

### Styling
Modify `styles.css` to customize colors, fonts, and layout.

## Troubleshooting

### Excel File Not Loading
- Ensure the file is in .xlsx format
- Check that column names match expected format
- Try opening in a local server instead of directly from file system

### Data Not Saving
- Use the Export feature to save changes
- Data is only stored in memory during the session

### Filters Not Working
- Clear all filters and try again
- Refresh the page and reload data

## Support

For issues or feature requests, please contact your system administrator.
