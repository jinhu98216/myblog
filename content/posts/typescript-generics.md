---
title: "TypeScript 泛型实战"
date: "2026-05-20"
tags: ["typescript", "generics", "frontend"]
category: "tech"
summary: "通过实际案例深入理解 TypeScript 泛型，从基础概念到高级模式。"
---

## 为什么需要泛型

泛型让我们编写灵活且类型安全的代码。没有泛型：

```typescript
function identity(value: any): any {
  return value
}
// 丢失了类型信息
const result = identity("hello") // 类型是 any
```

有了泛型：

```typescript
function identity<T>(value: T): T {
  return value
}
const result = identity("hello") // 类型是 string，自动推断
```

## 泛型约束

使用 `extends` 限制类型参数的范围：

```typescript
interface HasLength {
  length: number
}

function getLength<T extends HasLength>(value: T): number {
  return value.length
}

getLength("hello")    // OK
getLength([1, 2, 3])  // OK
// getLength(123)     // Error: number 没有 length
```

## 常用泛型模式

### 1. API 响应类型

```typescript
interface ApiResponse<T> {
  code: number
  message: string
  data: T
}

type UserResponse = ApiResponse<{
  id: string
  name: string
  email: string
}>
```

### 2. 工具类型

| 工具类型 | 作用 | 示例 |
|----------|------|------|
| `Partial<T>` | 所有属性变可选 | `Partial<User>` |
| `Required<T>` | 所有属性变必选 | `Required<Config>` |
| `Pick<T, K>` | 选取部分属性 | `Pick<User, "id" \| "name">` |
| `Omit<T, K>` | 排除部分属性 | `Omit<User, "password">` |
| `Record<K, V>` | 构建键值对类型 | `Record<string, number>` |

### 3. 条件类型

```typescript
type IsString<T> = T extends string ? "yes" : "no"

type A = IsString<string>  // "yes"
type B = IsString<number>  // "no"
```

## 实战：类型安全的事件系统

```typescript
type EventMap = {
  login: { userId: string }
  logout: { reason: string }
  error: { code: number; message: string }
}

function on<K extends keyof EventMap>(
  event: K,
  handler: (payload: EventMap[K]) => void
): void {
  // 实现...
}

on("login", (payload) => {
  console.log(payload.userId) // 类型安全！
})
```

## 总结

泛型是 TypeScript 最强大的特性之一。掌握泛型约束、常用模式和条件类型，能让你的代码既灵活又安全。
