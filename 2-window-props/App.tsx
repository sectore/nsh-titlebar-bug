import { mount, Text, View, windowSize } from "nsh";
import { Window } from "nsh/desktop";

// The red frame should fill the window; the text shows windowSize().
function App() {
  return (
    <View style={{ flex: 1, borderWidth: 4, borderColor: "red", alignItems: "center", justifyContent: "center" }}>
      <Text>{`windowSize: ${windowSize().width} x ${windowSize().height}`}</Text>
    </View>
  );
}

mount(() => <Window id="main" defaultSize={{ width: 1100, height: 760 }} titleBar={{ style: "hidden", height: 40 }}>{App}</Window>);
