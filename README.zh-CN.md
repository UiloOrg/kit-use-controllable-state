# 受控状态 @uilo/kit-use-controllable-state

[English](https://github.com/UiloOrg/kit-use-controllable-state/blob/main/README.md) | 简体中文

> 自动生成，请修改包内 `content/zh-CN.md` 后运行 `pnpm docs:gen`。

统一受控与非受控状态，供 `v-model` 组件复用。

- 分类：组合式函数
- 起始版本：0.1.1
- 仓库：[UiloOrg/kit-use-controllable-state](https://github.com/UiloOrg/kit-use-controllable-state)
- 文档：[uilo.dev/zh-CN/components/kit-use-controllable-state](https://uilo.dev/zh-CN/components/kit-use-controllable-state)

## 安装

```bash
pnpm add @uilo/kit-use-controllable-state
```

## 使用

```ts
import { ref } from 'vue';
import { useControllableState } from '@uilo/kit-use-controllable-state';

const value = ref<string>();
const { state, setState } = useControllableState({
  value,
  defaultValue: '',
  onChange: (next) => emit('update:modelValue', next),
});
```

- 传入 `value` 时为受控模式，`setState` 只触发 `onChange`。
- 未传 `value` 时使用内部状态，`defaultValue` 为初始值。
- 依赖 Vue 3.5+。

## API

### 函数

#### `useControllableState`

```ts
useControllableState<T>(options: ControllableStateOptions<T>): ControllableState<T>
```

统一受控/非受控状态，供 v-model 组件复用。

| 参数      | 类型                          | 默认值 | 说明 |
| --------- | ----------------------------- | ------ | ---- |
| `options` | `ControllableStateOptions<T>` | —      | —    |

**返回值**：`ControllableState<T>`

### 类型定义

#### `ControllableStateOptions`

| 字段           | 类型                  | 默认值 | 说明                           |
| -------------- | --------------------- | ------ | ------------------------------ |
| `value?`       | `Ref<T \| undefined>` | `—`    | 受控值；传入时以内层值为准。   |
| `defaultValue` | `T`                   | `—`    | 非受控初始值。                 |
| `onChange?`    | `(value: T) => void`  | `—`    | 每次设置时回调，无论受控与否。 |

#### `ControllableState`

| 字段       | 类型                 | 默认值 | 说明                                |
| ---------- | -------------------- | ------ | ----------------------------------- |
| `state`    | `Ref<T>`             | `—`    | 当前值。                            |
| `setState` | `(value: T) => void` | `—`    | 设置值；受控模式下只通知 onChange。 |
