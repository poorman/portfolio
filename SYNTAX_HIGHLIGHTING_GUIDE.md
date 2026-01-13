# Syntax Highlighting Guide

## ✅ Already Configured!

Syntax highlighting is **already set up** in your portfolio using:
- **react-syntax-highlighter** (installed)
- **VS Code Dark Plus** theme
- Support for **Python, C++, JavaScript, TypeScript**, and many more languages

## 🎨 Supported Languages

Your Sanity Studio supports these languages:
- ✅ **Python** (`python`)
- ✅ **C++** (`cpp`)
- ✅ **JavaScript** (`javascript`)
- ✅ **TypeScript** (`typescript`)
- ✅ **Java** (`java`)
- ✅ **Go** (`go`)
- ✅ **Rust** (`rust`)
- ✅ **SQL** (`sql`)
- ✅ **Shell/Bash** (`shell`)
- ✅ **JSON** (`json`)
- ✅ **YAML** (`yaml`)

## 📝 How to Add Code Blocks

### **In Sanity Studio (https://admin.pbieda.com)**

#### Method 1: Using the Insert Menu
1. Click where you want to add code
2. Click the **"+"** button in the toolbar
3. Select **"Code Block"**
4. Choose your language from the dropdown (e.g., Python, C++)
5. Paste your code
6. (Optional) Add a filename
7. Click **Publish**

#### Method 2: Using Keyboard Shortcut
1. Type **"/"** to open quick insert
2. Type **"code"** to filter
3. Select **"Code Block"**
4. Follow steps 4-7 above

### **Example: Python Code**

In Sanity, it will look like this:

```
┌─────────────────────────────────────────┐
│ Code Block                              │
├─────────────────────────────────────────┤
│ Language: Python        ▼               │
│ Filename: stream_ticks.py  (optional)   │
├─────────────────────────────────────────┤
│                                         │
│ import asyncio                          │
│ import aiohttp                          │
│                                         │
│ async def stream_ticks():               │
│     async with aiohttp.ClientSession()  │
│         as session:                     │
│         ...                             │
│                                         │
└─────────────────────────────────────────┘
```

### **Example: C++ Code**

```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> numbers = {1, 2, 3, 4, 5};
    
    for (const auto& num : numbers) {
        std::cout << num << std::endl;
    }
    
    return 0;
}
```

## 🎯 Current Blog Post Fix

### ❌ Wrong Way (What You Did)
```html
<div className="prose...">
import asyncio
...
</div>
```
**Problem:** HTML/JSX doesn't work in Sanity Studio!

### ✅ Correct Way
1. Go to https://admin.pbieda.com
2. Open your blog post
3. **Delete** the entire `<div className="prose...">...</div>` section
4. Click **"+"** or type **"/"**
5. Select **"Code Block"**
6. Choose **"Python"** from language dropdown
7. Paste your code (without the HTML tags)
8. Click **Publish**

## 🖼️ How It Will Look on Frontend

With proper code blocks, your code will display like this:

### Python Example
```python
import asyncio
import aiohttp

async def stream_ticks():
    async with aiohttp.ClientSession() as session:
        async with session.ws_connect("wss://api.exchange.example/ticks") as ws:
            async for msg in ws:
                tick = msg.json()
                print(f"{tick['symbol']} {tick['price']:.2f}")
```

**Features:**
- ✅ Dark theme (VS Code style)
- ✅ Syntax highlighting
- ✅ Line numbers (optional)
- ✅ Copy button
- ✅ Filename display (if provided)
- ✅ Proper indentation

### C++ Example
```cpp
#include <iostream>
#include <chrono>

int main() {
    auto start = std::chrono::high_resolution_clock::now();
    
    // Your trading logic here
    
    auto end = std::chrono::high_resolution_clock::now();
    auto duration = std::chrono::duration_cast<std::chrono::microseconds>(end - start);
    
    std::cout << "Execution time: " << duration.count() << "μs" << std::endl;
    return 0;
}
```

## 🔧 Technical Details

### Frontend Component
Location: `/frontend/src/app/blog/[slug]/page.tsx`

The code block component is already configured:
```typescript
code: ({ value }: any) => (
  <div className="my-6 rounded-lg overflow-hidden">
    {value.filename && (
      <div className="bg-gray-800 px-4 py-2 text-sm text-gray-300">
        {value.filename}
      </div>
    )}
    <SyntaxHighlighter
      language={value.language || 'javascript'}
      style={vscDarkPlus}
    >
      {value.code}
    </SyntaxHighlighter>
  </div>
)
```

### Sanity Schema
Location: `/sanity-studio/schemaTypes/blogPost.ts`

Code blocks are configured with:
- Multiple language options
- Optional filename field
- Proper validation

## 📚 Additional Tips

### 1. **Inline Code**
For inline code like `variable_name` or `function()`:
- Select the text
- Click the **`<>`** button in toolbar
- Or use markdown backticks in text

### 2. **Multiple Code Blocks**
You can add multiple code blocks in one post:
- Python example
- Output example (use `shell` language)
- C++ comparison

### 3. **Code with Filename**
Always add filenames for better context:
- `trading_bot.py`
- `latency_test.cpp`
- `config.yaml`

## ✨ Example Blog Post Structure

```
# My Trading Bot Journey

When I started with Python, I wrote this:

[Code Block: Python, "initial_bot.py"]
import asyncio
...

Then I rewrote it in C++ for performance:

[Code Block: C++, "optimized_bot.cpp"]
#include <iostream>
...

The results were impressive:

[Code Block: Shell, "benchmark_output.txt"]
Python: 250ms average latency
C++: 15ms average latency
```

## 🚀 Next Steps

1. ✅ Go to https://admin.pbieda.com
2. ✅ Open your blog post
3. ✅ Remove HTML `<div>` tags
4. ✅ Add proper Code Blocks using the "+" menu
5. ✅ Select language (Python, C++, etc.)
6. ✅ Paste your code
7. ✅ Add filename (optional but recommended)
8. ✅ Publish
9. ✅ View at https://pbieda.com/blog/your-post-slug

## 🎨 Customization (Optional)

If you want to change the theme later, edit:
`/frontend/src/app/blog/[slug]/page.tsx`

Available themes:
- `vscDarkPlus` (current)
- `oneDark`
- `dracula`
- `tomorrow`
- `atomDark`

Import from: `react-syntax-highlighter/dist/esm/styles/prism`

---

**Status:** ✅ Ready to use
**No additional setup needed!**

