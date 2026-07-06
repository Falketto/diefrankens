import { Map } from "./components/Map";

type Location = {
  id: string;
  imageUrl: string;
};

function App() {
  const locs: Location[] = [
    { id: "1", imageUrl: "https://placeholdit.com/1200x800/ffebeb" },
    { id: "2", imageUrl: "https://placeholdit.com/1200x800/ebebff" },
    { id: "3", imageUrl: "https://placeholdit.com/1200x800/ebffeb" },
  ];
  return (
    <div className="w-full">
      <div className="w-full h-screen">
        <Map />
      </div>
      {locs.map((l) => {
        return (
          <div key={l.id} className="w-full h-screen">
            <img src={l.imageUrl} className="h-full w-full object-cover" />
          </div>
        );
      })}
    </div>
  );
}

export default App;
