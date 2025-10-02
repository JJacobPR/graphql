import { useMutation, useQuery, useSubscription } from "@apollo/client";
import { addMessageMutation, messageAddedSubscription, messagesQuery } from "./queries";

export function useAddMessage() {
  const [mutate] = useMutation(addMessageMutation);

  const addMessage = async (text) => {
    const {
      data: { message },
    } = await mutate({
      variables: { text },
      update: (cache, { data }) => {
        const message = data?.message;
        cache.updateQuery({ query: messagesQuery }, (existing) => {
          if (existing && message) {
            return {
              messages: [...existing.messages, message],
            };
          } else {
            return existing;
          }
        });
      },
    });
    return message;
  };

  return { addMessage };
}

export function useMessages() {
  const { data } = useQuery(messagesQuery);
  useSubscription(messageAddedSubscription, {
    onData: ({ client, data }) => {
      const message = data?.data?.message;
      client.cache.updateQuery({ query: messagesQuery }, (existing) => {
        if (existing && message) {
          return {
            messages: [...existing.messages, message],
          };
        } else {
          return existing;
        }
      });
    },
  });
  return {
    messages: data?.messages ?? [],
  };
}
