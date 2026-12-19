// OpenCode 2.x face: a default { id, setup(ctx) } that exposes the 1.x
// plugin's hooks (auth methods, config, provider.models, auth.loader/usage).
import { AntMaasPlugin } from "./index.mjs"

export default {
  id: "antmaas",
  async setup() {
    return AntMaasPlugin()
  },
}
