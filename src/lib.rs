use wasm_bindgen::prelude::*;

/// Returns the version of this crate.
#[wasm_bindgen]
pub fn version() -> String {
    env!("CARGO_PKG_VERSION").to_owned()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn version_returns_the_crate_version() {
        assert_eq!(version(), "0.1.0");
    }
}
