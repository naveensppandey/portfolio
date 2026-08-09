import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaJava, FaServer, FaTerminal, FaCheckCircle, FaVial } from 'react-icons/fa';
import { SiSpringboot, SiSelenium, SiMysql } from 'react-icons/si';

const codeSnippets = {
  backend: `// SmartShelfX - Java Spring Boot Service
@RestController
@RequestMapping("/api/v1/inventory")
public class InventoryController {

    private final InventoryService inventoryService;
    private final ForecastEngine forecastEngine;

    @PostMapping("/restock/predict")
    public ResponseEntity<RestockResponse> predictStock(
            @Valid @RequestBody DemandRequest request) {
        log.info("Processing demand forecast SKU: {}", request.getSkuId());
        RestockPrediction prediction = forecastEngine.calculate(request);
        return ResponseEntity.ok(new RestockResponse(prediction));
    }
}`,
  test: `// Automated Quality Engineering - REST Assured & Selenium Test Suite
@Test
public void verifyInventoryRestockApiAndUiFlow() {
    // 1. API Automated Test Suite
    given()
        .header("Authorization", "Bearer " + jwtToken)
        .contentType(ContentType.JSON)
        .body(demandPayload)
    .when()
        .post("/api/v1/inventory/restock/predict")
    .then()
        .statusCode(200)
        .body("status", equalTo("SUCCESS"))
        .body("predictedRestock", greaterThan(0));

    // 2. UI Web Automation Validation via Selenium WebDriver
    driver.get(dashboardUrl);
    webDriverWait.until(ExpectedConditions.visibilityOfElementLocated(By.id("inventory-grid")));
    Assert.assertTrue(driver.findElement(By.id("stock-status")).isDisplayed());
}`,
  log: `[INFO] 15:10:02 - Starting Spring Boot Microservice v3.2...
[INFO] 15:10:03 - HikariPool-1 - MySQL Database Connected.
[TEST] 15:10:04 - Executing Automated API Suite (REST Assured)...
[TEST] 15:10:05 - Executing UI Web Automation (Selenium WebDriver)...
[SUCCESS] 15:10:06 - 48 Automated Regression & Smoke Tests Passed.
[CI/CD] 15:10:07 - Jenkins Pipeline Execution Completed: Build #142 SUCCESS.`
};

export const TerminalVisual = () => {
  const [activeTab, setActiveTab] = useState('backend');
  const [currentLogIndex, setCurrentLogIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLogIndex((prev) => (prev + 1) % 6);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative w-full max-w-2xl mx-auto rounded-2xl overflow-hidden glass-card border border-slate-700/80 shadow-2xl shadow-emerald-950/30"
    >
      {/* Terminal Window Header Bar */}
      <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
          <span className="ml-2 text-xs font-mono text-slate-400 flex items-center gap-1.5">
            <FaTerminal className="text-emerald-400 text-xs" /> naveen@software-engineer:~/dev-and-testing
          </span>
        </div>

        {/* Tech Badges */}
        <div className="hidden sm:flex items-center gap-2 text-[11px] font-mono text-slate-300">
          <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-1">
            <FaJava /> Java
          </span>
          <span className="px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/30 text-blue-400 flex items-center gap-1">
            <SiSelenium /> Selenium
          </span>
        </div>
      </div>

      {/* Editor Content Tabs */}
      <div className="bg-slate-950/80 border-b border-slate-800 flex items-center justify-between px-2 text-xs font-mono overflow-x-auto">
        <div className="flex items-center">
          <button
            onClick={() => setActiveTab('backend')}
            className={`px-3 py-2 flex items-center gap-1.5 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'backend'
                ? 'border-emerald-400 text-white bg-slate-900/80'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FaJava className="text-amber-500" /> InventoryService.java
          </button>

          <button
            onClick={() => setActiveTab('test')}
            className={`px-3 py-2 flex items-center gap-1.5 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'test'
                ? 'border-emerald-400 text-white bg-slate-900/80'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FaVial className="text-blue-400" /> ApiAutomationTest.java
          </button>

          <button
            onClick={() => setActiveTab('log')}
            className={`px-3 py-2 flex items-center gap-1.5 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'log'
                ? 'border-emerald-400 text-white bg-slate-900/80'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FaServer className="text-emerald-400" /> PipelineExecution.log
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          </button>
        </div>
      </div>

      {/* Editor Content Area */}
      <div className="p-4 sm:p-5 font-mono text-xs sm:text-sm bg-slate-950/95 leading-relaxed overflow-x-auto min-h-[310px] flex flex-col justify-between">
        {activeTab === 'backend' ? (
          <pre className="text-slate-200 selection:bg-emerald-500/30">
            <code>
              <span className="text-slate-500">// SmartShelfX - Java Spring Boot Microservice</span>
              {'\n'}
              <span className="text-amber-400">@RestController</span>
              {'\n'}
              <span className="text-amber-400">@RequestMapping</span>(<span className="text-emerald-300">"/api/v1/inventory"</span>)
              {'\n'}
              <span className="text-purple-400">public class</span> <span className="text-cyan-300 font-bold">InventoryController</span> {'{'}
              {'\n\n'}
              {'    '}<span className="text-purple-400">private final</span> <span className="text-cyan-300">InventoryService</span> <span className="text-slate-200">inventoryService</span>;
              {'\n'}
              {'    '}<span className="text-purple-400">private final</span> <span className="text-cyan-300">ForecastEngine</span> <span className="text-slate-200">forecastEngine</span>;
              {'\n\n'}
              {'    '}<span className="text-amber-400">@PostMapping</span>(<span className="text-emerald-300">"/restock/predict"</span>)
              {'\n'}
              {'    '}<span className="text-purple-400">public</span> <span className="text-cyan-300">ResponseEntity</span>&lt;<span className="text-cyan-300">RestockResponse</span>&gt; <span className="text-emerald-400">predictStock</span>(
              {'\n'}
              {'            '}<span className="text-amber-400">@Valid @RequestBody</span> <span className="text-cyan-300">DemandRequest</span> <span className="text-slate-300">request</span>) {'{'}
              {'\n'}
              {'        '}<span className="text-slate-300">log</span>.<span className="text-emerald-400">info</span>(<span className="text-emerald-300">"Processing demand forecast SKU: {}"</span>, request.getSkuId());
              {'\n'}
              {'        '}<span className="text-cyan-300">RestockPrediction</span> prediction = forecastEngine.<span className="text-emerald-400">calculate</span>(request);
              {'\n'}
              {'        '}<span className="text-purple-400">return</span> <span className="text-cyan-300">ResponseEntity</span>.<span className="text-emerald-400">ok</span>(new <span className="text-cyan-300">RestockResponse</span>(prediction));
              {'\n'}
              {'    '}
              {'}'}
              {'\n'}
              {'}'}
            </code>
          </pre>
        ) : activeTab === 'test' ? (
          <pre className="text-slate-200 selection:bg-blue-500/30">
            <code>
              <span className="text-slate-500">// Quality Engineering - Automated Testing (REST Assured & Selenium)</span>
              {'\n'}
              <span className="text-amber-400">@Test</span>
              {'\n'}
              <span className="text-purple-400">public void</span> <span className="text-blue-400 font-bold">verifyInventoryRestockApiAndUiFlow</span>() {'{'}
              {'\n'}
              {'    '}<span className="text-slate-400">// 1. Automated REST API Verification</span>
              {'\n'}
              {'    '}<span className="text-cyan-300">given</span>()
              {'\n'}
              {'        '}.<span className="text-emerald-400">header</span>(<span className="text-emerald-300">"Authorization"</span>, <span className="text-emerald-300">"Bearer "</span> + jwtToken)
              {'\n'}
              {'        '}.<span className="text-emerald-400">contentType</span>(<span className="text-cyan-300">ContentType</span>.JSON)
              {'\n'}
              {'        '}.<span className="text-emerald-400">body</span>(demandPayload)
              {'\n'}
              {'    '}.<span className="text-cyan-300">when</span>()
              {'\n'}
              {'        '}.<span className="text-emerald-400">post</span>(<span className="text-emerald-300">"/api/v1/inventory/restock/predict"</span>)
              {'\n'}
              {'    '}.<span className="text-cyan-300">then</span>()
              {'\n'}
              {'        '}.<span className="text-emerald-400">statusCode</span>(200)
              {'\n'}
              {'        '}.<span className="text-emerald-400">body</span>(<span className="text-emerald-300">"status"</span>, <span className="text-cyan-300">equalTo</span>(<span className="text-emerald-300">"SUCCESS"</span>));
              {'\n\n'}
              {'    '}<span className="text-slate-400">// 2. Web UI Automation (Selenium WebDriver)</span>
              {'\n'}
              {'    '}driver.<span className="text-emerald-400">get</span>(dashboardUrl);
              {'\n'}
              {'    '}<span className="text-cyan-300">Assert</span>.<span className="text-emerald-400">assertTrue</span>(driver.<span className="text-emerald-400">findElement</span>(<span className="text-cyan-300">By</span>.<span className="text-emerald-400">id</span>(<span className="text-emerald-300">"stock-grid"</span>)).<span className="text-emerald-400">isDisplayed</span>());
              {'\n'}
              {'}'}
            </code>
          </pre>
        ) : (
          <div className="space-y-2 text-slate-300 selection:bg-emerald-500/30">
            {codeSnippets.log.split('\n').map((line, idx) => (
              <div
                key={idx}
                className={`transition-opacity duration-300 flex items-start gap-2 ${
                  idx <= currentLogIndex + 2 ? 'opacity-100' : 'opacity-30'
                }`}
              >
                <span className="text-slate-600 select-none">$</span>
                <span
                  className={
                    line.includes('[SUCCESS]') || line.includes('[TEST]')
                      ? 'text-emerald-400 font-semibold'
                      : line.includes('[CI/CD]')
                      ? 'text-cyan-400 font-semibold'
                      : 'text-slate-300'
                  }
                >
                  {line}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Live Status Bar Footer */}
        <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>REST & Automation Suite: Active</span>
          </div>
          <span className="text-slate-400 hidden sm:inline">UTF-8 | Development & Quality Engineering</span>
        </div>
      </div>
    </motion.div>
  );
};
