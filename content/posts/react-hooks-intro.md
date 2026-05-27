---
title: "React Hooks 入门指南"
date: "2026-05-25"
tags: ["react", "hooks", "frontend"]
category: "tech"
summary: "从零开始理解 React Hooks 的核心概念，包括 useState、useEffect 和自定义 Hooks。"
---

## 什么是 Hooks

React Hooks 是 React 16.8 引入的特性，让你在函数组件中使用状态和生命周期等特性。

## useState：状态管理

最基本的 Hook，用于在函数组件中添加状态：

```typescript
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <button onClick={() => setCount(c => c + 1)}>
      点击了 {count} 次
    </button>
  )
}
```

### 关键点

- `useState` 返回一个数组：当前值和更新函数
- 更新函数可以接收新值或函数（基于前一个状态）
- 初始值只在首次渲染时使用

## useEffect：副作用处理

用于处理副作用，如数据获取、订阅、DOM 操作：

```typescript
import { useState, useEffect } from 'react'

function UserProfile({ userId }: { userId: string }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    fetch(`/api/users/${userId}`)
      .then(res => res.json())
      .then(setUser)
  }, [userId]) // 依赖数组：userId 变化时重新执行

  return <div>{user?.name}</div>
}
```

### 依赖数组规则

| 依赖数组 | 行为 |
|----------|------|
| 不传 | 每次渲染后都执行 |
| `[]` | 仅挂载时执行一次 |
| `[a, b]` | a 或 b 变化时执行 |

## 自定义 Hooks

将可复用逻辑抽取为自定义 Hook：

```typescript
function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : initialValue
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue] as const
}
```

## 总结

Hooks 让 React 函数组件拥有了完整的能力，同时保持代码的简洁和可复用性。掌握 `useState` 和 `useEffect` 是学习 React 的第一步。
