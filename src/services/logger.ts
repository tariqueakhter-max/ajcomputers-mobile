const DEV = __DEV__;

class Logger {

  info(tag: string, message: any) {
    if (DEV) {
      console.log(`🟢 [${tag}]`, message);
    }
  }

  warn(tag: string, message: any) {
    if (DEV) {
      console.warn(`🟡 [${tag}]`, message);
    }
  }

  error(tag: string, message: any) {
    console.error(`🔴 [${tag}]`, message);
  }

  payment(message: any) {
    if (DEV) {
      console.log("💳 PAYMENT", message);
    }
  }

  auth(message: any) {
    if (DEV) {
      console.log("🔐 AUTH", message);
    }
  }

  network(message: any) {
    if (DEV) {
      console.log("🌐 NETWORK", message);
    }
  }

}

export default new Logger();