import { useState } from "react";
import { Text, View } from "react-native";
import { User, UserList, UserRole } from "./types";

export default function Index() {
  const [variable, setVariable] = useState<number>(0);
  const [variable2, setVariable2] = useState<number>(0);
  const [user, setUser] = useState<User>({
    name: "João",
    age: 25,
    email: "joao@example.com",
    isAdmin: false,
    status: "active",
    role: UserRole.User,
  });
  const [userList, setUserList] = useState<UserList>([
    {
      name: "João",
      age: 25,
      email: "joao@example.com",
      isAdmin: false,
      status: "active",
      role: UserRole.User,
    },
    {
      name: "Maria",
      age: 25,
      email: "maria@example.com",
      isAdmin: false,
      status: "active",
      role: UserRole.User,
    },
    {
      name: "Jose",
      age: 25,
      email: "jose@example.com",
      isAdmin: false,
      status: "active",
      role: UserRole.User,
    },
  ]);

  function teste() {
    const { age, ...resto } = user;

    userList
      .filter((user) => user.age > 20)
      .map((user) => {
        console.log(
          JSON.stringify(user, ["name", "age", "email", "isAdmin", "role"], 2),
        );
      });
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text onPress={teste}>Edit app/index.tsx to edit this screen.</Text>
    </View>
  );
}
