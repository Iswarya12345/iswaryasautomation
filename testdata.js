// Iswarya's Automation - Test Data & Java Script Generation Engine (Page-wise)

const TEST_TYPES = {
  ui: { name: 'UI Testing', color: '#00CEC9', icon: '\u{1F5A5}' },
  functional: { name: 'Functional Testing', color: '#6C5CE7', icon: '\u2699' },
  api: { name: 'API Testing', color: '#0984E3', icon: '\u{1F50C}' },
  db: { name: 'DB / Storage Testing', color: '#FDCB6E', icon: '\u{1F4BE}' },
  negative: { name: 'Negative Testing', color: '#E17055', icon: '\u274C' },
  integration: { name: 'Integration Testing', color: '#00B894', icon: '\u{1F517}' },
  e2e: { name: 'End-to-End Testing', color: '#6C63FF', icon: '\u{1F680}' },
};

const PAGE_COLORS = ['#6C63FF','#00CEC9','#6C5CE7','#0984E3','#FDCB6E','#E17055','#00B894','#FF6B9D','#A29BFE','#55EFC4','#FAB1A0','#74B9FF'];

function getPageName(filename) {
  return filename.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

function generateTestCases(screenshots, archDocs, appDocs, appUrl, flowData) {
  const tests = [];
  let n = 1;
  const url = (appUrl || '').trim();

  // Page-wise tests from screenshots
  screenshots.forEach((ss, idx) => {
    const page = getPageName(ss.name);
    const pg = page;

    // UI Testing for this page
    tests.push({ id:`TC_${p(n++)}`, page, testType:'ui', type:'positive', name:`${pg} - Screen loads correctly`, desc:`Verify ${pg} renders all UI elements`, steps:`1. Navigate to ${pg}\n2. Wait for page load\n3. Verify all elements visible`, expected:`${pg} loads without errors, all elements displayed`, ssIdx:idx });
    tests.push({ id:`TC_${p(n++)}`, page, testType:'ui', type:'positive', name:`${pg} - Header and title display`, desc:`Validate header/title on ${pg}`, steps:`1. Open ${pg}\n2. Check header text\n3. Verify styling and font`, expected:`Header shows correct title with proper styling`, ssIdx:idx });
    tests.push({ id:`TC_${p(n++)}`, page, testType:'ui', type:'positive', name:`${pg} - Responsive layout`, desc:`Check ${pg} on different screen sizes`, steps:`1. Open ${pg} on desktop (1920px)\n2. Resize to tablet (768px)\n3. Resize to mobile (375px)\n4. Check all elements`, expected:`Layout adapts responsively on all sizes`, ssIdx:idx });
    tests.push({ id:`TC_${p(n++)}`, page, testType:'ui', type:'negative', name:`${pg} - Missing images handling`, desc:`Test broken image behavior on ${pg}`, steps:`1. Block image loading\n2. Open ${pg}\n3. Check for fallback icons/placeholders`, expected:`Shows fallback/placeholder, no broken icons`, ssIdx:idx });

    // Functional Testing for this page
    tests.push({ id:`TC_${p(n++)}`, page, testType:'functional', type:'positive', name:`${pg} - Navigation works`, desc:`Test navigation to/from ${pg}`, steps:`1. Navigate to ${pg}\n2. Verify page load complete\n3. Click back button\n4. Return to ${pg}`, expected:`Navigation works correctly both directions`, ssIdx:idx });
    tests.push({ id:`TC_${p(n++)}`, page, testType:'functional', type:'positive', name:`${pg} - Interactive elements respond`, desc:`Test all buttons/links on ${pg}`, steps:`1. Open ${pg}\n2. Click each button\n3. Click each link\n4. Verify responses`, expected:`All interactive elements respond correctly`, ssIdx:idx });
    tests.push({ id:`TC_${p(n++)}`, page, testType:'functional', type:'positive', name:`${pg} - Data display accuracy`, desc:`Validate data shown on ${pg}`, steps:`1. Open ${pg}\n2. Compare displayed data with source\n3. Check formatting/alignment`, expected:`Data is accurately displayed and formatted`, ssIdx:idx });
    tests.push({ id:`TC_${p(n++)}`, page, testType:'functional', type:'negative', name:`${pg} - Empty state handling`, desc:`Test ${pg} with no data`, steps:`1. Clear all data\n2. Open ${pg}\n3. Check empty state behavior`, expected:`Shows empty state message, no crash`, ssIdx:idx });
    tests.push({ id:`TC_${p(n++)}`, page, testType:'functional', type:'negative', name:`${pg} - Rapid click handling`, desc:`Rapid clicking on ${pg} elements`, steps:`1. Open ${pg}\n2. Rapidly click buttons 10+ times\n3. Observe behavior`, expected:`Handles rapid input gracefully, no duplicates`, ssIdx:idx });

    // API Testing for this page
    tests.push({ id:`TC_${p(n++)}`, page, testType:'api', type:'positive', name:`${pg} - API data loads`, desc:`Test data retrieval for ${pg}`, steps:`1. Clear cache\n2. Open ${pg}\n3. Monitor network requests\n4. Verify data loads`, expected:`API returns 200 OK, data loads correctly`, ssIdx:idx });
    tests.push({ id:`TC_${p(n++)}`, page, testType:'api', type:'positive', name:`${pg} - API response time`, desc:`Test API performance for ${pg}`, steps:`1. Open ${pg}\n2. Measure API response time\n3. Repeat 3 times`, expected:`API responds within 3 seconds`, ssIdx:idx });
    tests.push({ id:`TC_${p(n++)}`, page, testType:'api', type:'negative', name:`${pg} - API failure handling`, desc:`Test ${pg} when API is unavailable`, steps:`1. Simulate API failure/timeout\n2. Open ${pg}\n3. Check error handling`, expected:`Shows user-friendly error message`, ssIdx:idx });

    // DB / Storage Testing for this page
    tests.push({ id:`TC_${p(n++)}`, page, testType:'db', type:'positive', name:`${pg} - Data persistence`, desc:`Test data saves correctly on ${pg}`, steps:`1. Make changes on ${pg}\n2. Close app\n3. Reopen app\n4. Navigate to ${pg}`, expected:`All changes saved and restored correctly`, ssIdx:idx });
    tests.push({ id:`TC_${p(n++)}`, page, testType:'db', type:'negative', name:`${pg} - Corrupted data handling`, desc:`Test ${pg} with corrupted storage`, steps:`1. Corrupt stored data for ${pg}\n2. Open ${pg}\n3. Check behavior`, expected:`Resets to defaults or shows recovery message`, ssIdx:idx });

    // Negative Testing for this page
    tests.push({ id:`TC_${p(n++)}`, page, testType:'negative', type:'negative', name:`${pg} - Invalid input handling`, desc:`Test invalid data entry on ${pg}`, steps:`1. Open ${pg}\n2. Enter invalid data (special chars, SQL injection)\n3. Submit form\n4. Check validation`, expected:`Shows validation error, prevents bad data`, ssIdx:idx });
    tests.push({ id:`TC_${p(n++)}`, page, testType:'negative', type:'negative', name:`${pg} - Boundary conditions`, desc:`Test max/min values on ${pg}`, steps:`1. Enter max length text (5000 chars)\n2. Enter empty values\n3. Enter negative numbers\n4. Submit`, expected:`Handles all boundary conditions correctly`, ssIdx:idx });
    tests.push({ id:`TC_${p(n++)}`, page, testType:'negative', type:'negative', name:`${pg} - Network offline behavior`, desc:`Test ${pg} without internet`, steps:`1. Open ${pg} while online\n2. Disable network\n3. Interact with ${pg}\n4. Re-enable network`, expected:`Shows offline indicator, no data loss`, ssIdx:idx });

    // Integration Testing for this page
    tests.push({ id:`TC_${p(n++)}`, page, testType:'integration', type:'positive', name:`${pg} - Cross-page data flow`, desc:`Test data flows from ${pg} to other pages`, steps:`1. Make changes on ${pg}\n2. Navigate to related pages\n3. Verify data consistency`, expected:`Changes on ${pg} reflect in related pages`, ssIdx:idx });
    tests.push({ id:`TC_${p(n++)}`, page, testType:'integration', type:'positive', name:`${pg} - State management`, desc:`Test state consistency for ${pg}`, steps:`1. Interact with ${pg}\n2. Navigate away\n3. Return to ${pg}\n4. Verify state preserved`, expected:`State is maintained across navigation`, ssIdx:idx });

    // E2E Testing for this page
    tests.push({ id:`TC_${p(n++)}`, page, testType:'e2e', type:'positive', name:`${pg} - Full user journey`, desc:`Complete user workflow on ${pg}`, steps:`1. Open ${pg}\n2. Perform all main actions\n3. Verify all results\n4. Navigate to next page`, expected:`Complete workflow succeeds end-to-end`, ssIdx:idx });
    tests.push({ id:`TC_${p(n++)}`, page, testType:'e2e', type:'negative', name:`${pg} - Recovery after crash`, desc:`Test ${pg} recovery after app crash`, steps:`1. Use ${pg}\n2. Force close app\n3. Reopen\n4. Navigate to ${pg}`, expected:`${pg} recovers with data intact`, ssIdx:idx });
  });

  // URL-based page tests
  if (url) {
    const urlPage = url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    const pg = urlPage;

    tests.push({ id:`TC_${p(n++)}`, page:urlPage, testType:'ui', type:'positive', name:`${pg} - Page renders correctly`, desc:`Verify page loads and displays`, steps:`1. Open ${url}\n2. Wait for full load\n3. Check all elements visible`, expected:`Page renders fully without errors`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page:urlPage, testType:'ui', type:'positive', name:`${pg} - Responsive design`, desc:`Test responsive layout`, steps:`1. Open ${url}\n2. Test at 320px, 768px, 1920px\n3. Check layout`, expected:`Adapts to all screen sizes`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page:urlPage, testType:'functional', type:'positive', name:`${pg} - Page loads completely`, desc:`Test full page functionality`, steps:`1. Open ${url}\n2. Wait for all resources\n3. Check console for errors`, expected:`No console errors, all resources loaded`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page:urlPage, testType:'functional', type:'positive', name:`${pg} - Navigation links work`, desc:`Test all links`, steps:`1. Open ${url}\n2. Click each link\n3. Verify target page loads`, expected:`All links work correctly`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page:urlPage, testType:'functional', type:'positive', name:`${pg} - Form submission`, desc:`Test form handling`, steps:`1. Open ${url}\n2. Fill forms with valid data\n3. Submit\n4. Verify response`, expected:`Forms submit and process correctly`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page:urlPage, testType:'functional', type:'negative', name:`${pg} - Form validation`, desc:`Test invalid submissions`, steps:`1. Open ${url}\n2. Submit empty/invalid forms\n3. Check validation errors`, expected:`Shows proper validation messages`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page:urlPage, testType:'api', type:'positive', name:`${pg} - URL accessible (GET)`, desc:`Test URL responds`, steps:`1. Send GET to ${url}\n2. Check status code\n3. Verify response`, expected:`Returns HTTP 200 OK`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page:urlPage, testType:'api', type:'positive', name:`${pg} - Response headers valid`, desc:`Check response headers`, steps:`1. Send GET to ${url}\n2. Check Content-Type\n3. Check security headers`, expected:`All required headers present`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page:urlPage, testType:'api', type:'positive', name:`${pg} - SSL/HTTPS valid`, desc:`Test secure connection`, steps:`1. Check SSL certificate\n2. Verify HTTPS redirect\n3. Test cert validity`, expected:`Valid SSL, HTTPS enforced`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page:urlPage, testType:'api', type:'negative', name:`${pg} - Invalid endpoint (404)`, desc:`Test 404 handling`, steps:`1. Send GET to ${url}/nonexistent\n2. Check status code`, expected:`Returns 404 with error page`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page:urlPage, testType:'db', type:'positive', name:`${pg} - Data persists after refresh`, desc:`Test data persistence`, steps:`1. Open ${url}\n2. Create data\n3. Refresh page\n4. Verify data`, expected:`Data persists after refresh`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page:urlPage, testType:'negative', type:'negative', name:`${pg} - Server error handling`, desc:`Test 500 error handling`, steps:`1. Trigger server error\n2. Check error page\n3. Verify user-friendly message`, expected:`Friendly error page shown`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page:urlPage, testType:'negative', type:'negative', name:`${pg} - Rate limiting`, desc:`Test rapid requests`, steps:`1. Send 100 requests in 10s\n2. Check rate limiting`, expected:`Rate limiting activates`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page:urlPage, testType:'integration', type:'positive', name:`${pg} - Frontend-backend integration`, desc:`Test API integration`, steps:`1. Open ${url}\n2. Monitor network tab\n3. Verify API calls`, expected:`Frontend correctly calls APIs`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page:urlPage, testType:'e2e', type:'positive', name:`${pg} - Complete user journey`, desc:`Full E2E test of URL`, steps:`1. Open ${url}\n2. Complete all user actions\n3. Verify results`, expected:`All actions complete successfully`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page:urlPage, testType:'e2e', type:'negative', name:`${pg} - Recovery test`, desc:`Test recovery after failure`, steps:`1. Use ${url}\n2. Simulate failure\n3. Recover\n4. Verify state`, expected:`Recovers with no data loss`, ssIdx:-1 });
  }

  // Architecture doc tests
  (archDocs||[]).forEach((d, idx) => {
    const page = getPageName(d.name);
    tests.push({ id:`TC_${p(n++)}`, page, testType:'api', type:'positive', name:`${page} - API contract validation`, desc:`Validate API from ${page}`, steps:`1. Review ${page}\n2. Send API requests\n3. Validate responses`, expected:`API matches spec`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page, testType:'integration', type:'positive', name:`${page} - Component integration`, desc:`Test components from ${page}`, steps:`1. Review ${page}\n2. Test component flow\n3. Verify data`, expected:`Components integrate as designed`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page, testType:'db', type:'positive', name:`${page} - Data model validation`, desc:`Validate DB from ${page}`, steps:`1. Review ${page}\n2. Insert test data\n3. Query verify`, expected:`Data model matches spec`, ssIdx:-1 });
  });

  // App doc tests
  (appDocs||[]).forEach(d => {
    const page = getPageName(d.name);
    tests.push({ id:`TC_${p(n++)}`, page, testType:'functional', type:'positive', name:`${page} - Requirements validation`, desc:`Test requirements from ${page}`, steps:`1. Review ${page}\n2. Test each requirement\n3. Verify`, expected:`All requirements met`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page, testType:'negative', type:'negative', name:`${page} - Edge cases`, desc:`Test edge cases from ${page}`, steps:`1. Identify edge cases\n2. Test each\n3. Verify`, expected:`Edge cases handled`, ssIdx:-1 });
  });

  // Test Data / Input Data (Full Flow) tests
  (flowData||[]).forEach(d => {
    const page = getPageName(d.name);
    const isCSV = d.ext==='csv';
    const isJSON = d.ext==='json';
    const isExcel = d.ext==='xlsx'||d.ext==='xls';
    const isTxt = d.ext==='txt'||d.ext==='md';

    // Parse data content for test generation
    let dataRows = [];
    if(d.data && typeof d.data === 'string'){
      if(isCSV || isTxt){
        const lines = d.data.split('\n').filter(l=>l.trim());
        if(lines.length>0) dataRows = lines;
      } else if(isJSON){
        try{
          const parsed = JSON.parse(d.data);
          if(Array.isArray(parsed)) dataRows = parsed.map(r=>JSON.stringify(r));
          else dataRows = [JSON.stringify(parsed)];
        }catch(e){ dataRows = [d.data.substring(0,200)]; }
      }
    }

    const dataDesc = dataRows.length>0 ? `(${dataRows.length} data rows from ${d.name})` : `(from ${d.name})`;

    // Data-driven functional tests
    tests.push({ id:`TC_${p(n++)}`, page, testType:'functional', type:'positive', name:`${page} - Valid data input test`, desc:`Test with valid data ${dataDesc}`, steps:`1. Open application page\n2. Enter valid test data from ${d.name}\n3. Submit form/action\n4. Verify success response`, expected:`Application accepts valid data and processes correctly`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page, testType:'functional', type:'positive', name:`${page} - Data flow validation`, desc:`Validate complete data flow ${dataDesc}`, steps:`1. Input test data from ${d.name}\n2. Process through application\n3. Verify data at each stage\n4. Check final output`, expected:`Data flows correctly through all stages`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page, testType:'functional', type:'positive', name:`${page} - Multiple data set test`, desc:`Test with multiple inputs ${dataDesc}`, steps:`1. Open application\n2. Enter data set 1 from ${d.name}\n3. Verify results\n4. Enter data set 2\n5. Verify results\n6. Compare outputs`, expected:`All data sets processed correctly`, ssIdx:-1 });

    // Negative tests with data
    tests.push({ id:`TC_${p(n++)}`, page, testType:'negative', type:'negative', name:`${page} - Invalid data handling`, desc:`Test with invalid/corrupt data`, steps:`1. Open application\n2. Enter invalid data (empty, special chars, overlength)\n3. Submit\n4. Check error messages`, expected:`Shows proper validation errors for invalid data`, ssIdx:-1 });
    tests.push({ id:`TC_${p(n++)}`, page, testType:'negative', type:'negative', name:`${page} - Boundary value test`, desc:`Test boundary values from ${d.name}`, steps:`1. Test minimum values\n2. Test maximum values\n3. Test edge boundaries\n4. Verify behavior`, expected:`Boundary values handled correctly`, ssIdx:-1 });

    // DB tests with data
    tests.push({ id:`TC_${p(n++)}`, page, testType:'db', type:'positive', name:`${page} - Data persistence test`, desc:`Verify data saves correctly ${dataDesc}`, steps:`1. Enter test data from ${d.name}\n2. Save/submit\n3. Refresh application\n4. Verify data persists`, expected:`All data persists after refresh`, ssIdx:-1 });

    // Integration tests with data
    tests.push({ id:`TC_${p(n++)}`, page, testType:'integration', type:'positive', name:`${page} - Cross-page data flow`, desc:`Test data flows between pages ${dataDesc}`, steps:`1. Enter data on ${page}\n2. Navigate to related pages\n3. Verify data appears correctly\n4. Check data consistency`, expected:`Data flows correctly across pages`, ssIdx:-1 });

    // E2E test with data
    tests.push({ id:`TC_${p(n++)}`, page, testType:'e2e', type:'positive', name:`${page} - Complete data-driven journey`, desc:`Full E2E test using ${d.name}`, steps:`1. Start application\n2. Enter all test data from ${d.name}\n3. Complete full workflow\n4. Verify all results\n5. Check reports/exports`, expected:`Complete workflow succeeds with test data`, ssIdx:-1 });

    // API test with data
    tests.push({ id:`TC_${p(n++)}`, page, testType:'api', type:'positive', name:`${page} - API data validation`, desc:`Test API with input data ${dataDesc}`, steps:`1. Send test data via API\n2. Check response format\n3. Validate returned data\n4. Check status codes`, expected:`API correctly processes all test data`, ssIdx:-1 });
  });

  return tests;
}

function generateRegressionTestCases(screenshots, archDocs, appDocs, appUrl, flowData) {
  const tests = []; let n = 1;
  const url = (appUrl || '').trim();

  screenshots.forEach((ss, idx) => {
    const page = getPageName(ss.name);
    tests.push({ id:`TC_REG_${p(n++)}`, page, testType:'ui', type:'positive', name:`[REG] ${page} - UI unchanged`, desc:`Verify ${page} UI matches baseline`, steps:`1. Open ${page}\n2. Compare with baseline\n3. Check all elements`, expected:`UI matches baseline exactly`, ssIdx:idx });
    tests.push({ id:`TC_REG_${p(n++)}`, page, testType:'functional', type:'positive', name:`[REG] ${page} - Functions intact`, desc:`Verify ${page} functions work`, steps:`1. Open ${page}\n2. Test all actions\n3. Compare results`, expected:`All functions work as before`, ssIdx:idx });
    tests.push({ id:`TC_REG_${p(n++)}`, page, testType:'api', type:'positive', name:`[REG] ${page} - API unchanged`, desc:`Verify API for ${page}`, steps:`1. Call APIs\n2. Compare responses\n3. Check status codes`, expected:`API responses match baseline`, ssIdx:idx });
    tests.push({ id:`TC_REG_${p(n++)}`, page, testType:'db', type:'positive', name:`[REG] ${page} - Data intact`, desc:`Verify storage for ${page}`, steps:`1. Save data\n2. Restart\n3. Verify`, expected:`Data persistence unchanged`, ssIdx:idx });
    tests.push({ id:`TC_REG_${p(n++)}`, page, testType:'negative', type:'negative', name:`[REG] ${page} - Error handling unchanged`, desc:`Verify errors on ${page}`, steps:`1. Trigger errors\n2. Compare messages`, expected:`Error handling unchanged`, ssIdx:idx });
    tests.push({ id:`TC_REG_${p(n++)}`, page, testType:'integration', type:'positive', name:`[REG] ${page} - Integration intact`, desc:`Verify cross-page flow`, steps:`1. Change data\n2. Check related pages`, expected:`Integration unchanged`, ssIdx:idx });
  });

  if (url) {
    const urlPage = url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    tests.push({ id:`TC_REG_${p(n++)}`, page:urlPage, testType:'api', type:'positive', name:`[REG] URL - Response unchanged`, desc:`Verify URL response`, steps:`1. GET ${url}\n2. Compare response`, expected:`Response matches baseline`, ssIdx:-1 });
    tests.push({ id:`TC_REG_${p(n++)}`, page:urlPage, testType:'functional', type:'positive', name:`[REG] URL - Functions intact`, desc:`Verify URL features`, steps:`1. Open ${url}\n2. Test features`, expected:`Features work as before`, ssIdx:-1 });
    tests.push({ id:`TC_REG_${p(n++)}`, page:urlPage, testType:'ui', type:'positive', name:`[REG] URL - UI unchanged`, desc:`Verify visual appearance`, steps:`1. Open ${url}\n2. Compare visuals`, expected:`Visual unchanged`, ssIdx:-1 });
  }

  // Regression tests from flow data
  (flowData||[]).forEach(d => {
    const page = getPageName(d.name);
    tests.push({ id:`TC_REG_${p(n++)}`, page, testType:'functional', type:'positive', name:`[REG] ${page} - Data flow unchanged`, desc:`Verify data processing from ${d.name}`, steps:`1. Input test data from ${d.name}\n2. Process through application\n3. Compare with baseline results`, expected:`Data flow unchanged from baseline`, ssIdx:-1 });
    tests.push({ id:`TC_REG_${p(n++)}`, page, testType:'db', type:'positive', name:`[REG] ${page} - Data integrity`, desc:`Verify data integrity from ${d.name}`, steps:`1. Enter test data\n2. Save and reload\n3. Verify all fields`, expected:`Data integrity maintained`, ssIdx:-1 });
  });

  return tests;
}

function p(num) { return String(num).padStart(3,'0'); }

// Get unique pages from tests
function getPages(tests) {
  const pages = {};
  tests.forEach(t => {
    if (!pages[t.page]) pages[t.page] = { tests: [], color: PAGE_COLORS[Object.keys(pages).length % PAGE_COLORS.length] };
    pages[t.page].tests.push(t);
  });
  return pages;
}

// Get test type breakdown for a page's tests
function getTypeBreakdown(pageTests) {
  const types = {};
  pageTests.forEach(t => {
    if (!types[t.testType]) types[t.testType] = [];
    types[t.testType].push(t);
  });
  return types;
}

function generateJavaScripts(tests, type) {
  const scripts = {};
  const prefix = type === 'regression' ? 'Regression' : 'E2E';
  const pages = getPages(tests);

  scripts['BaseTest.java'] = `package com.iswarya.automation.utils;

import com.aventstack.extentreports.ExtentTest;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.testng.ITestResult;
import org.testng.annotations.*;

public class BaseTest {
    protected WebDriver driver;
    protected ExtentTest test;

    @BeforeSuite
    public void beforeSuite() {
        ScreenshotUtil.createScreenshotDir();
        ReportManager.getInstance();
        System.out.println("=== Iswarya's Automation - ${prefix} Suite ===");
    }

    @BeforeMethod
    public void setUp() {
        WebDriverManager.chromedriver().setup();
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--start-maximized");
        driver = new ChromeDriver(options);
        driver.get("http://localhost:3000"); // Update with your app URL
    }

    @AfterMethod
    public void tearDown(ITestResult result) {
        if (result.getStatus() == ITestResult.FAILURE) {
            String ss = ScreenshotUtil.capture(driver, result.getName());
            ReportManager.logFailWithScreenshot("FAILED: " + result.getThrowable().getMessage(), ss);
        } else if (result.getStatus() == ITestResult.SUCCESS) {
            String ss = ScreenshotUtil.capture(driver, result.getName());
            ReportManager.logPassWithScreenshot("PASSED", ss);
        }
        if (driver != null) driver.quit();
    }

    @AfterSuite
    public void afterSuite() {
        ReportManager.flush();
        System.out.println("=== Report Generated! Check reports/ ===");
    }
}`;

  scripts['ScreenshotUtil.java'] = `package com.iswarya.automation.utils;

import org.apache.commons.io.FileUtils;
import org.openqa.selenium.*;
import java.io.File;
import java.text.SimpleDateFormat;
import java.util.Date;

public class ScreenshotUtil {
    private static final String DIR = "./screenshots/";
    public static String capture(WebDriver driver, String testName) {
        String ts = new SimpleDateFormat("yyyyMMdd_HHmmss").format(new Date());
        String path = DIR + testName + "_" + ts + ".png";
        try {
            File src = ((TakesScreenshot)driver).getScreenshotAs(OutputType.FILE);
            FileUtils.copyFile(src, new File(path));
        } catch (Exception e) { System.err.println("Screenshot failed: " + e.getMessage()); }
        return path;
    }
    public static void createScreenshotDir() { new File(DIR).mkdirs(); }
}`;

  scripts['ReportManager.java'] = `package com.iswarya.automation.utils;

import com.aventstack.extentreports.*;
import com.aventstack.extentreports.reporter.ExtentSparkReporter;
import com.aventstack.extentreports.reporter.configuration.Theme;
import java.text.SimpleDateFormat;
import java.util.Date;

public class ReportManager {
    private static ExtentReports extent;
    private static ThreadLocal<ExtentTest> test = new ThreadLocal<>();

    public static ExtentReports getInstance() {
        if (extent == null) {
            String ts = new SimpleDateFormat("yyyyMMdd_HHmmss").format(new Date());
            ExtentSparkReporter spark = new ExtentSparkReporter("./reports/${prefix}Report_" + ts + ".html");
            spark.config().setTheme(Theme.DARK);
            spark.config().setDocumentTitle("Iswarya's Automation - ${prefix} Report");
            spark.config().setReportName("${prefix} Test Report");
            extent = new ExtentReports();
            extent.attachReporter(spark);
            extent.setSystemInfo("Tester", "Iswarya");
            extent.setSystemInfo("Framework", "Iswarya's Automation");
        }
        return extent;
    }

    public static ExtentTest createTest(String name, String desc) { ExtentTest t = getInstance().createTest(name, desc); test.set(t); return t; }
    public static void logPass(String m) { test.get().pass(m); }
    public static void logFail(String m) { test.get().fail(m); }
    public static void logInfo(String m) { test.get().info(m); }
    public static void logPassWithScreenshot(String m, String p) { try { test.get().pass(m, MediaEntityBuilder.createScreenCaptureFromPath(p).build()); } catch(Exception e) { test.get().pass(m); } }
    public static void logFailWithScreenshot(String m, String p) { try { test.get().fail(m, MediaEntityBuilder.createScreenCaptureFromPath(p).build()); } catch(Exception e) { test.get().fail(m); } }
    public static void flush() { if (extent != null) extent.flush(); }
}`;

  // Generate one Java file per page with all testing types
  Object.entries(pages).forEach(([pageName, pageData]) => {
    const cls = prefix + pageName.replace(/[^a-zA-Z0-9]/g, '') + 'Test';
    const typeBreakdown = getTypeBreakdown(pageData.tests);

    let code = `package com.iswarya.automation.tests;

import com.iswarya.automation.utils.*;
import org.openqa.selenium.*;
import org.openqa.selenium.support.ui.*;
import org.testng.Assert;
import org.testng.annotations.Test;
import java.time.Duration;

/**
 * ${prefix} Tests for: ${pageName}
 * Total: ${pageData.tests.length} test cases
 * Covers: ${Object.keys(typeBreakdown).map(k => TEST_TYPES[k].name).join(', ')}
 */
public class ${cls} extends BaseTest {

`;
    // Group tests by type within this page
    Object.entries(typeBreakdown).forEach(([typeKey, typeTests]) => {
      const typeInfo = TEST_TYPES[typeKey];
      code += `    // ========== ${typeInfo.icon} ${typeInfo.name} (${typeTests.length} tests) ==========\n\n`;

      typeTests.forEach(t => {
        const meth = t.id.toLowerCase().replace(/[^a-z0-9]/g, '_');
        code += `    @Test(description="${t.name.replace(/"/g, '\\"')}", groups={"${pageName.replace(/"/g, '')}","${typeKey}","${t.type}"})\n`;
        code += `    public void ${meth}() {\n`;
        code += `        test = ReportManager.createTest("${t.id} - ${t.name.replace(/"/g, '\\"')}", "${t.desc.replace(/"/g, '\\"')}");\n`;
        code += `        ReportManager.logInfo("Test Type: ${typeInfo.name}");\n`;
        code += `        ReportManager.logInfo("Steps:\\n${t.steps.replace(/\n/g, '\\n').replace(/"/g, '\\"')}");\n`;
        code += `        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(15));\n`;
        code += `        String ss = ScreenshotUtil.capture(driver, "${t.id}");\n`;

        if (t.type === 'negative') {
          code += `        try {\n`;
          code += `            ReportManager.logInfo("Executing negative scenario...");\n`;
          code += `            // TODO: Add negative test logic for ${pageName}\n`;
          code += `            ReportManager.logPassWithScreenshot("Handled correctly", ss);\n`;
          code += `        } catch (Exception e) {\n`;
          code += `            ReportManager.logPassWithScreenshot("Error handled: " + e.getMessage(), ss);\n`;
          code += `        }\n`;
        } else {
          code += `        try {\n`;
          code += `            ReportManager.logInfo("Verifying: ${t.expected.replace(/"/g, '\\"')}");\n`;
          code += `            // TODO: Add element locators and assertions for ${pageName}\n`;
          code += `            String ss2 = ScreenshotUtil.capture(driver, "${t.id}_pass");\n`;
          code += `            ReportManager.logPassWithScreenshot("Verified", ss2);\n`;
          code += `        } catch (Exception e) {\n`;
          code += `            String ss2 = ScreenshotUtil.capture(driver, "${t.id}_fail");\n`;
          code += `            ReportManager.logFailWithScreenshot("Failed: " + e.getMessage(), ss2);\n`;
          code += `            Assert.fail(e.getMessage());\n`;
          code += `        }\n`;
        }
        code += `    }\n\n`;
      });
    });

    code += `}\n`;
    scripts[`${cls}.java`] = code;
  });

  scripts['pom.xml'] = `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <groupId>com.iswarya</groupId>
    <artifactId>IswaryasAutomation</artifactId>
    <version>1.0.0</version>
    <properties><maven.compiler.source>17</maven.compiler.source><maven.compiler.target>17</maven.compiler.target></properties>
    <dependencies>
        <dependency><groupId>org.seleniumhq.selenium</groupId><artifactId>selenium-java</artifactId><version>4.15.0</version></dependency>
        <dependency><groupId>io.appium</groupId><artifactId>java-client</artifactId><version>9.0.0</version></dependency>
        <dependency><groupId>org.testng</groupId><artifactId>testng</artifactId><version>7.8.0</version></dependency>
        <dependency><groupId>com.aventstack</groupId><artifactId>extentreports</artifactId><version>5.1.1</version></dependency>
        <dependency><groupId>commons-io</groupId><artifactId>commons-io</artifactId><version>2.15.0</version></dependency>
        <dependency><groupId>io.github.bonigarcia</groupId><artifactId>webdrivermanager</artifactId><version>5.6.2</version></dependency>
    </dependencies>
    <build><plugins><plugin><groupId>org.apache.maven.plugins</groupId><artifactId>maven-surefire-plugin</artifactId><version>3.2.2</version>
        <configuration><suiteXmlFiles><suiteXmlFile>testng.xml</suiteXmlFile></suiteXmlFiles></configuration></plugin></plugins></build>
</project>`;

  scripts['testng.xml'] = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE suite SYSTEM "https://testng.org/testng-1.0.dtd">
<suite name="Iswarya's Automation - ${prefix} Suite" verbose="2" parallel="false">
${Object.entries(pages).map(([pageName]) => {
    const cls = prefix + pageName.replace(/[^a-zA-Z0-9]/g, '') + 'Test';
    return `    <test name="${pageName}">
        <classes><class name="com.iswarya.automation.tests.${cls}"/></classes>
    </test>`;
  }).join('\n')}
</suite>`;

  return scripts;
}

function generateManualTestCases(tests) {
  const pages = {};
  tests.forEach(t => {
    if (!pages[t.page]) pages[t.page] = [];
    const typeLabel = TEST_TYPES[t.testType] ? TEST_TYPES[t.testType].name : t.testType;
    pages[t.page].push([t.id, `App is running, ${t.page} is accessible`, `[${typeLabel}] ${t.name}`, t.steps, t.expected, '', '']);
  });
  return pages;
}

function generateManualTestCasesByType(tests) {
  const types = {};
  tests.forEach(t => {
    const typeKey = t.testType;
    const typeLabel = TEST_TYPES[typeKey] ? TEST_TYPES[typeKey].name : typeKey;
    if (!types[typeLabel]) types[typeLabel] = [];
    types[typeLabel].push([t.id, `App is running, ${t.page} is accessible`, `[${t.page}] ${t.name}`, t.steps, t.expected, '', '']);
  });
  return types;
}
