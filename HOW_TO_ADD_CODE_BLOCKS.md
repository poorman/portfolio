# 📝 How to Add Code Blocks in Sanity Studio

## ✅ Setup Complete!

Syntax highlighting is now ready for **both Blog Posts and Projects** at https://pbieda.com

## 🎯 Step-by-Step Instructions

### **Step 1: Open Your Blog Post**

1. Go to **https://admin.pbieda.com**
2. Sign in with Google
3. Click **"Blog Posts"** in the left sidebar
4. Open the blog post where you want to add code

### **Step 2: Remove Any HTML Code**

If you have HTML/JSX code like this:
```html
<div className="prose...">
import asyncio
...
</div>
```

**DELETE IT ALL** - it won't work in Sanity!

### **Step 3: Insert a Code Block**

#### Method A: Using the "+" Button
1. Click where you want the code
2. Click the **"+" button** in the toolbar
3. Select **"Code Block"**

#### Method B: Using "/" Shortcut
1. Place cursor where you want code
2. Type **"/"**
3. Type **"code"**
4. Press Enter on "Code Block"

### **Step 4: Configure the Code Block**

You'll see a code editor with these fields:

```
┌─────────────────────────────────────────────┐
│ ▼ Language: [Select...]               ↓    │  ← Choose your language
├─────────────────────────────────────────────┤
│ Filename: [optional]                        │  ← e.g., "stream_ticks.py"
├─────────────────────────────────────────────┤
│ Code:                                       │
│                                             │
│ [Your code goes here]                       │  ← Paste your code
│                                             │
│                                             │
└─────────────────────────────────────────────┘
```

### **Step 5: Select Language**

Click the **"Language"** dropdown and choose:

**For Python:**
- Select **"Python"**

**For C++:**
- Select **"C++"**

**Other options:**
- JavaScript
- TypeScript
- Java
- Go
- Rust
- SQL
- Shell
- JSON
- YAML

### **Step 6: Add Your Code**

Paste your code in the code area (WITHOUT any HTML tags):

#### ✅ CORRECT:
```python
import asyncio
import aiohttp
import time

async def stream_ticks():
    async with aiohttp.ClientSession() as session:
        async with session.ws_connect("wss://api.exchange.example/ticks") as ws:
            async for msg in ws:
                tick = msg.json()
                print(f"{tick['symbol']} {tick['price']:.2f} @ {time.time():.6f}")

asyncio.run(stream_ticks())
```

#### ❌ WRONG:
```html
<div className="prose">
import asyncio
...
</div>
```

### **Step 7: Add Filename (Optional but Recommended)**

In the "Filename" field, add something like:
- `stream_ticks.py`
- `trading_bot.cpp`
- `latency_test.py`
- `main.cpp`

This will display above your code block on the website.

### **Step 8: Publish**

Click the **"Publish"** button in the bottom right corner.

---

## 🔍 Real Example: Your Trading Bot Post

### Current Post Text:
```
When I started experimenting with live market feeds...

[Here you'll add the code block]

It worked — until it didn't...
```

### How to Add the Code Block:

1. **Position cursor** after "...streaming tick data from a WebSocket feed."
2. **Press Enter** to create a new line
3. **Type "/"** and select "Code Block"
4. **Select "Python"** from language dropdown
5. **Add filename:** `stream_ticks.py`
6. **Paste this code:**

```python
import asyncio
import aiohttp
import time

async def stream_ticks():
    async with aiohttp.ClientSession() as session:
        async with session.ws_connect("wss://api.exchange.example/ticks") as ws:
            async for msg in ws:
                tick = msg.json()
                print(f"{tick['symbol']} {tick['price']:.2f} @ {time.time():.6f}")

asyncio.run(stream_ticks())
```

7. **Click "Publish"**

---

## 🎨 How It Will Look on Your Website

### With Filename:
```
┌─────────────────────────────────────────────┐
│ stream_ticks.py                             │  ← Filename (dark gray bar)
├─────────────────────────────────────────────┤
│ 1  import asyncio                           │
│ 2  import aiohttp                           │  ← Syntax highlighted code
│ 3  import time                              │  (VS Code Dark+ theme)
│ 4                                           │
│ 5  async def stream_ticks():                │
│ 6      async with aiohttp.ClientSession()  │
│ 7          as session:                      │
│ 8          ...                              │
└─────────────────────────────────────────────┘
```

### Features:
- ✅ **Dark theme** (VS Code style)
- ✅ **Syntax highlighting** (keywords, strings, functions)
- ✅ **Proper indentation**
- ✅ **Filename display** (optional)
- ✅ **Rounded corners**
- ✅ **Responsive design**

---

## 🐍 Python Example

### In Sanity Studio:

**Language:** Python  
**Filename:** `latency_test.py`

**Code:**
```python
import time
from statistics import mean

def measure_latency(iterations=1000):
    latencies = []
    
    for _ in range(iterations):
        start = time.perf_counter()
        # Simulate market data processing
        data = {"symbol": "BTC", "price": 45000.00}
        process_tick(data)
        end = time.perf_counter()
        
        latencies.append((end - start) * 1000)  # Convert to ms
    
    print(f"Average latency: {mean(latencies):.2f}ms")
    print(f"Min latency: {min(latencies):.2f}ms")
    print(f"Max latency: {max(latencies):.2f}ms")

measure_latency()
```

---

## ⚡ C++ Example

### In Sanity Studio:

**Language:** C++  
**Filename:** `high_frequency_trading.cpp`

**Code:**
```cpp
#include <iostream>
#include <chrono>
#include <vector>

using namespace std::chrono;

class LatencyMonitor {
private:
    std::vector<long> latencies;
    
public:
    void recordTick() {
        auto start = high_resolution_clock::now();
        
        // Process market data
        processTick();
        
        auto end = high_resolution_clock::now();
        auto duration = duration_cast<microseconds>(end - start);
        
        latencies.push_back(duration.count());
    }
    
    void printStats() {
        long sum = 0;
        for (auto lat : latencies) {
            sum += lat;
        }
        
        std::cout << "Average latency: " 
                  << (sum / latencies.size()) 
                  << "μs" << std::endl;
    }
};

int main() {
    LatencyMonitor monitor;
    
    for (int i = 0; i < 1000; i++) {
        monitor.recordTick();
    }
    
    monitor.printStats();
    return 0;
}
```

---

## 💡 Pro Tips

### 1. **Multiple Code Blocks**
You can add multiple code blocks in one post:
- Python implementation
- C++ optimization
- Shell output comparison

### 2. **Code Comments**
Add comments in your code for better explanation:
```python
# This is where the latency issue occurs
async with session.ws_connect(url) as ws:
    # Event loop overhead adds 200-300ms here
    async for msg in ws:
        process(msg)
```

### 3. **Before/After Comparisons**
Show optimization results:

**Before (Python):**
```python
# Slow version - 250ms latency
data = await fetch_data()
```

**After (C++):**
```cpp
// Fast version - 15ms latency
Data data = fetchDataSync();
```

### 4. **Inline Code**
For short code snippets in text, use inline code:
- Select the text
- Click the **`<>`** button
- Example: The `asyncio.run()` function...

---

## 🚨 Common Mistakes

### ❌ DON'T Do This:
```html
<div className="prose">
import asyncio
</div>
```
**Why:** HTML/JSX doesn't work in Sanity!

### ❌ DON'T Do This:
```
import asyncio
```
**Why:** Regular text won't have syntax highlighting!

### ✅ DO This:
Use the **Code Block** feature with proper language selection!

---

## 📚 Quick Reference

| Action | How To |
|--------|--------|
| Insert code block | Press "/" → "Code Block" |
| Change language | Click language dropdown |
| Add filename | Type in "Filename" field |
| Delete code block | Click three dots → Delete |
| Move code block | Drag and drop |
| Duplicate code block | Click three dots → Duplicate |

---

## 🔄 Your Current Blog Post Fix

### What to do RIGHT NOW:

1. ✅ Go to https://admin.pbieda.com
2. ✅ Open your blog post
3. ✅ **Delete everything between** `<div className=...` and `</div>`
4. ✅ Place cursor where the code should be
5. ✅ Type "/" and select "Code Block"
6. ✅ Select "Python"
7. ✅ Add filename: `stream_ticks.py`
8. ✅ Paste your Python code (without HTML tags)
9. ✅ Click "Publish"
10. ✅ Visit https://pbieda.com/blog/your-post-slug to see it working!

---

## ✨ Result

After following these steps, your code will appear beautifully formatted with:
- ✅ Proper Python syntax highlighting
- ✅ Dark theme (VS Code style)
- ✅ Filename badge
- ✅ Professional appearance
- ✅ Responsive on mobile

**No more HTML tags needed!**
**Everything works through Sanity's built-in Code Block feature!**

---

**Status:** ✅ Ready to use  
**Support:** Blog Posts ✅ | Projects ✅  
**Languages:** Python ✅ | C++ ✅ | 9 more ✅

