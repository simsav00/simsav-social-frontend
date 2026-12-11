import { useEffect, useState } from "react";
import { getAllUsers } from "@api/User";
import { useFlash }  from "@context/FlashContext";
import UserCard from "@features/user/UserCard";
import AnimatedList from "@/app/features/shared/AnimatedList";
import { useSubmit } from "@hooks/useSubmit";

export default function AllUsers() {

  const { showFlash } = useFlash();
  const [users, setUsers] = useState([]);

  const { submit } = useSubmit({
    action: async () =>await getAllUsers(),

    onSuccess: (result) => {
      if(result?.success) {
        setUsers(result.data);
      }
    },

    onError: (err) => showFlash(err?.message),
  });

  useEffect(() => {
    submit();
  }, []);

  return (
    <section className="w-full mx-auto max-w-[48rem]">
      <AnimatedList className="flex flex-col gap-4">
        {users?.map(({username, avatar, id}) => (
          <UserCard
            key={username}
            username={username}
            avatar={avatar}
            url={`/user/${id}`}
          />
        ))}
      </AnimatedList>
    </section>
  );
}
