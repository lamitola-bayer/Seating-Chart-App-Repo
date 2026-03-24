$excel = New-Object -ComObject Excel.Application
$excel.Visible = $false
$workbook = $excel.Workbooks.Open("c:\Users\slami\OneDrive - Bayer\Desktop\Seating Chart App Repo\SeatingChart_Tools_App.xlsx")
$sheet = $workbook.Sheets.Item(1)
$usedRange = $sheet.UsedRange
$rows = $usedRange.Rows.Count
$cols = $usedRange.Columns.Count
Write-Host "Sheet Name: $($sheet.Name)"
Write-Host "Total Rows: $rows"
Write-Host "Total Columns: $cols"
Write-Host ""
Write-Host "Column Headers:"
for($c=1; $c -le $cols; $c++) {
    $val = $sheet.Cells.Item(1, $c).Text
    Write-Host "  Column $c : '$val'"
}
Write-Host ""
Write-Host "Sample data (rows 2-10):"
for($r=2; $r -le [Math]::Min($rows, 10); $r++) {
    $line = "Row $r : "
    for($c=1; $c -le $cols; $c++) {
        $val = $sheet.Cells.Item($r, $c).Text
        $line += "[$val] "
    }
    Write-Host $line
}
Write-Host ""
Write-Host "Last 5 rows:"
for($r=[Math]::Max(2, $rows-4); $r -le $rows; $r++) {
    $line = "Row $r : "
    for($c=1; $c -le $cols; $c++) {
        $val = $sheet.Cells.Item($r, $c).Text
        $line += "[$val] "
    }
    Write-Host $line
}
$workbook.Close($false)
$excel.Quit()
[System.Runtime.Interopservices.Marshal]::ReleaseComObject($excel) | Out-Null
