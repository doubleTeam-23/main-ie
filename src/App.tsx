import React, { useState } from "react";
import {
  AdvancedCalculator,
  BasicCalculator,
  BMICalculator,
  CalculatorApp,
  CalculusPanel,
  EquationSolver,
  GraphingTool,
  MatrixCalculator,
  UnitConverters,
} from "./components";

const App: React.FC = () => {
  const [activeTool, setActiveTool] = useState("basic");

  const renderTool = () => {
    switch (activeTool) {
      case "basic": return <BasicCalculator />;
      case "advanced": return <AdvancedCalculator />;
      case "bmi": return <BMICalculator />;
      case "matrix": return <MatrixCalculator />;
      case "equation": return <EquationSolver />;
      case "graph": return <GraphingTool />;
      case "calc": return <CalculatorApp />;
      case "calculus": return <CalculusPanel />;
      case "unit": return <UnitConverters />;
      default: return <div>请选择一个功能</div>;
    }
  };

  return (
    <div style={{ fontFamily: "Arial", textAlign: "center", padding: 20 }}>
      <h1>多功能计算器系统</h1>
      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setActiveTool("basic")}>基础计算器</button>
        <button onClick={() => setActiveTool("advanced")}>高级计算器</button>
        <button onClick={() => setActiveTool("bmi")}>BMI计算</button>
        <button onClick={() => setActiveTool("matrix")}>矩阵计算</button>
        <button onClick={() => setActiveTool("equation")}>方程求解</button>
        <button onClick={() => setActiveTool("graph")}>函数绘图</button>
        <button onClick={() => setActiveTool("calculus")}>微积分面板</button>
        <button onClick={() => setActiveTool("unit")}>单位换算</button>
      </div>

      <div style={{ border: "1px solid #ccc", borderRadius: 8, padding: 20 }}>
        {renderTool()}
      </div>
    </div>
  );
};

export default App;
